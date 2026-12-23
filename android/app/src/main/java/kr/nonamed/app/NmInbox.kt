package kr.nonamed.app

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone

/**
 * 받은 주문함(nm_inbox) 보내기
 *  1순위: 기기 출입증(이 폰 전용 비밀값) → rpc/nm_inbox_push — 앱이 꺼져 있어도, 로그인 토큰이 끝나도 바로 보냄
 *  2순위: 웹이 넘겨준 로그인 토큰 → rest/v1/nm_inbox (출입증이 아직 없을 때)
 *  둘 다 안 되면 폰에 쌓아 두고 다음 기회에 보냄 (최근 500건)
 *  출입증은 웹이 로그인·회사가 정해질 때 발급해서 넘겨주고, 로그아웃·회사 바뀜이면 폐기함
 */
object NmInbox {
    private const val PREF = "nm_inbox"
    private const val K_SESSION = "session"
    private const val K_DEVICE = "device"
    private const val K_QUEUE = "queue"
    private val lock = Any()
    @Volatile private var sending = false

    private fun prefs(ctx: Context) = ctx.applicationContext.getSharedPreferences(PREF, Context.MODE_PRIVATE)

    fun setSession(ctx: Context, json: String) {
        prefs(ctx).edit().putString(K_SESSION, json).apply()
        flush(ctx)
    }

    fun clearSession(ctx: Context) { prefs(ctx).edit().remove(K_SESSION).apply() }

    // ── 기기 출입증 ──
    fun setDevice(ctx: Context, json: String) {
        try { JSONObject(json) } catch (_: Exception) { return }
        prefs(ctx).edit().putString(K_DEVICE, json).apply()
        flush(ctx)
    }

    /** 웹에 알려줄 정보 (비밀값은 빼고) */
    fun deviceInfo(ctx: Context): String {
        val d = device(ctx) ?: return "{\"has\":false}"
        return JSONObject().apply { put("has", true); put("cid", d.optString("cid")); put("uid", d.optString("uid")) }.toString()
    }

    /** 출입증 폐기: 서버에 알리고 폰에서 지움 */
    fun revokeDevice(ctx: Context) {
        val d = device(ctx) ?: return
        prefs(ctx).edit().remove(K_DEVICE).apply()
        Thread {
            try {
                post(d.optString("url") + "/rest/v1/rpc/nm_device_revoke", d.optString("key"), null,
                    JSONObject().put("p_secret", d.optString("secret")).toString())
            } catch (_: Exception) {}
        }.start()
    }

    private fun device(ctx: Context): JSONObject? = try {
        val s = prefs(ctx).getString(K_DEVICE, null)
        if (s == null) null else JSONObject(s).takeIf { it.optString("secret").isNotBlank() && it.optString("url").isNotBlank() }
    } catch (_: Exception) { null }

    fun pendingCount(ctx: Context): Int = synchronized(lock) { readQueue(ctx).length() }

    /** 알림 한 건을 대기열에 넣고 보내기 시도 */
    fun add(ctx: Context, source: String, sender: String, senderName: String, body: String, postTime: Long, dedup: String) {
        synchronized(lock) {
            val q = readQueue(ctx)
            for (i in 0 until q.length()) if (q.optJSONObject(i)?.optString("dedup_key") == dedup) return
            q.put(JSONObject().apply {
                put("source", source)
                put("sender", sender)
                put("sender_name", senderName)
                put("body", body)
                put("received_at", iso(postTime))
                put("at", postTime)
                put("dedup_key", dedup)
            })
            while (q.length() > 500) q.remove(0)
            prefs(ctx).edit().putString(K_QUEUE, q.toString()).apply()
        }
        flush(ctx)
    }

    fun flush(ctx: Context) {
        if (sending) return
        sending = true
        Thread {
            try { flushNow(ctx) } catch (_: Exception) {} finally { sending = false }
        }.start()
    }

    /** 백그라운드 작업(NmFlushWorker)용: 끝날 때까지 기다림 */
    fun flushBlocking(ctx: Context) {
        if (sending) return
        sending = true
        try { flushNow(ctx) } catch (_: Exception) {} finally { sending = false }
    }

    private fun flushNow(ctx: Context) {
        val got = mutableListOf<JSONObject>()
        var stop: Result? = null
        while (true) {
            val item = synchronized(lock) { readQueue(ctx).optJSONObject(0) } ?: break
            val r = sendOne(ctx, item)
            if (r == Result.DONE || r == Result.DROP) {
                synchronized(lock) {
                    val q = readQueue(ctx)
                    if (q.length() > 0 && q.optJSONObject(0)?.optString("dedup_key") == item.optString("dedup_key")) q.remove(0)
                    prefs(ctx).edit().putString(K_QUEUE, q.toString()).apply()
                }
                if (r == Result.DONE) got.add(item)
            } else { stop = r; break }   // 나중에
        }
        // 폰 알림으로 결과 알려주기
        val pending = pendingCount(ctx)
        when {
            pending > 0 && stop == Result.LATER_LOGIN -> NmNotify.needLogin(ctx, pending)
            pending > 0 -> { NmNotify.waitingNet(ctx, pending); NmFlushWorker.schedule(ctx) }
            got.isNotEmpty() -> NmNotify.sent(ctx, got)
        }
    }

    private enum class Result { DONE, DROP, LATER, LATER_LOGIN }

    private fun sendOne(ctx: Context, item: JSONObject): Result {
        // 1) 기기 출입증
        val d = device(ctx)
        if (d != null) {
            val body = JSONObject().apply {
                put("p_secret", d.optString("secret"))
                put("p_source", item.optString("source"))
                put("p_sender", item.optString("sender"))
                put("p_sender_name", item.optString("sender_name"))
                put("p_body", item.optString("body"))
                put("p_received_at", item.optString("received_at"))
                put("p_dedup", item.optString("dedup_key"))
            }
            val (code, text) = post(d.optString("url") + "/rest/v1/rpc/nm_inbox_push", d.optString("key"), null, body.toString())
            if (code in 200..299) {
                if (text.contains("revoked")) prefs(ctx).edit().remove(K_DEVICE).apply()   // 폐기된 출입증 → 토큰 방식으로
                else return Result.DONE
            } else if (code == 400 || code == 422) return Result.DROP
            else if (code != 401 && code != 403 && code != 404) return Result.LATER
        }
        // 2) 로그인 토큰
        val s = try { JSONObject(prefs(ctx).getString(K_SESSION, null) ?: return Result.LATER_LOGIN) } catch (_: Exception) { return Result.LATER_LOGIN }
        val url = s.optString("url"); val key = s.optString("key"); val token = s.optString("token"); val cid = s.optString("cid")
        if (url.isBlank() || key.isBlank() || token.isBlank() || cid.isBlank()) return Result.LATER_LOGIN
        val exp = s.optLong("exp", 0)
        if (exp > 0 && exp * 1000 < System.currentTimeMillis() + 30_000) return Result.LATER_LOGIN
        val row = JSONObject(item.toString()).apply { put("company_id", cid); put("kind", "sales") }
        val (code, _) = post("$url/rest/v1/nm_inbox", key, token, row.toString())
        return when {
            code in 200..299 || code == 409 -> Result.DONE
            code == 400 || code == 422 -> Result.DROP
            code == 401 || code == 403 -> Result.LATER_LOGIN
            else -> Result.LATER
        }
    }

    private fun post(endpoint: String, key: String, token: String?, body: String): Pair<Int, String> {
        val c = URL(endpoint).openConnection() as HttpURLConnection
        return try {
            c.requestMethod = "POST"
            c.connectTimeout = 15_000; c.readTimeout = 15_000
            c.doOutput = true
            c.setRequestProperty("apikey", key)
            if (token != null) c.setRequestProperty("Authorization", "Bearer $token")
            c.setRequestProperty("Content-Type", "application/json")
            c.setRequestProperty("Prefer", "return=minimal")
            c.outputStream.use { it.write(body.toByteArray(Charsets.UTF_8)) }
            val code = c.responseCode
            val text = try { (if (code in 200..299) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: "" } catch (_: Exception) { "" }
            Pair(code, text)
        } catch (_: Exception) { Pair(-1, "") } finally { c.disconnect() }
    }

    private fun readQueue(ctx: Context): JSONArray =
        try { JSONArray(prefs(ctx).getString(K_QUEUE, "[]")) } catch (_: Exception) { JSONArray() }

    private fun iso(t: Long): String = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US).apply { timeZone = TimeZone.getTimeZone("UTC") }.format(Date(t))
}
