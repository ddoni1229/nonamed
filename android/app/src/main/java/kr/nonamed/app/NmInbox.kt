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
 *  - 웹이 넘겨준 로그인 정보(주소·공개키·토큰·회사)를 저장
 *  - 알림에서 받은 글을 대기열에 쌓고, 토큰이 살아 있으면 서버로 보냄
 *  - 토큰은 앱이 새로 고치지 않음(웹이 새로 고칠 때마다 다시 넘겨줌) → 토큰이 끝났으면 다음 기회에 보냄
 */
object NmInbox {
    private const val PREF = "nm_inbox"
    private const val K_SESSION = "session"
    private const val K_QUEUE = "queue"
    private val lock = Any()
    @Volatile private var sending = false

    private fun prefs(ctx: Context) = ctx.applicationContext.getSharedPreferences(PREF, Context.MODE_PRIVATE)

    fun setSession(ctx: Context, json: String) {
        prefs(ctx).edit().putString(K_SESSION, json).apply()
        flush(ctx)
    }

    fun clearSession(ctx: Context) { prefs(ctx).edit().remove(K_SESSION).apply() }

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
                put("dedup_key", dedup)
            })
            // 너무 오래 못 보낸 경우 최근 500건만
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

    private fun flushNow(ctx: Context) {
        val s = try { JSONObject(prefs(ctx).getString(K_SESSION, null) ?: return) } catch (_: Exception) { return }
        val url = s.optString("url"); val key = s.optString("key"); val token = s.optString("token"); val cid = s.optString("cid")
        if (url.isBlank() || key.isBlank() || token.isBlank() || cid.isBlank()) return
        val exp = s.optLong("exp", 0)
        if (exp > 0 && exp * 1000 < System.currentTimeMillis() + 30_000) return   // 토큰 끝남 → 웹이 새 토큰을 줄 때까지 대기
        while (true) {
            val item = synchronized(lock) { readQueue(ctx).optJSONObject(0) } ?: return
            val row = JSONObject(item.toString()).apply { put("company_id", cid); put("kind", "sales") }
            val code = post("$url/rest/v1/nm_inbox", key, token, row.toString())
            if (code in 200..299 || code == 409) {
                synchronized(lock) {
                    val q = readQueue(ctx)
                    if (q.length() > 0 && q.optJSONObject(0)?.optString("dedup_key") == item.optString("dedup_key")) q.remove(0)
                    prefs(ctx).edit().putString(K_QUEUE, q.toString()).apply()
                }
            } else if (code == 400 || code == 422) {
                // 형식 오류 → 다시 보내도 안 됨, 버림
                synchronized(lock) { val q = readQueue(ctx); if (q.length() > 0) q.remove(0); prefs(ctx).edit().putString(K_QUEUE, q.toString()).apply() }
            } else return   // 401·403(토큰·권한)·네트워크 → 나중에
        }
    }

    private fun post(endpoint: String, key: String, token: String, body: String): Int {
        val c = URL(endpoint).openConnection() as HttpURLConnection
        return try {
            c.requestMethod = "POST"
            c.connectTimeout = 15_000; c.readTimeout = 15_000
            c.doOutput = true
            c.setRequestProperty("apikey", key)
            c.setRequestProperty("Authorization", "Bearer $token")
            c.setRequestProperty("Content-Type", "application/json")
            c.setRequestProperty("Prefer", "return=minimal")
            c.outputStream.use { it.write(body.toByteArray(Charsets.UTF_8)) }
            c.responseCode
        } catch (_: Exception) { -1 } finally { c.disconnect() }
    }

    private fun readQueue(ctx: Context): JSONArray =
        try { JSONArray(prefs(ctx).getString(K_QUEUE, "[]")) } catch (_: Exception) { JSONArray() }

    private fun iso(t: Long): String = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US).apply { timeZone = TimeZone.getTimeZone("UTC") }.format(Date(t))
}
