package kr.nonamed.app

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * 받은 문자 처리 결과를 폰 알림 한 줄로 (소리 없음, 같은 알림을 계속 고쳐 씀)
 *  - 짜요짜요 · 문자 4건 받음 (보낸 사람마다 따로, 5분 안 문자를 모아서, 펼치면 줄마다)
 *  - 보내기 대기 N건 · 인터넷 연결되면 보냄
 *  - 로그인 필요 · 앱을 한 번 열어 주세요
 */
object NmNotify {
    private const val CH = "nm_inbox"
    private const val ID = 7001

    private fun channel(ctx: Context) {
        if (Build.VERSION.SDK_INT >= 26) {
            val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
            if (nm.getNotificationChannel(CH) == null) {
                nm.createNotificationChannel(NotificationChannel(CH, "문자 주문 받기", NotificationManager.IMPORTANCE_LOW).apply {
                    description = "받은 문자·카톡을 서버에 보냈는지 알려줌"
                    setShowBadge(false)
                })
            }
        }
    }

    private fun allowed(ctx: Context): Boolean =
        Build.VERSION.SDK_INT < 33 || ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED

    private fun firstLine(s: String): String {
        val t = s.lineSequence().map { it.trim() }.filter { it.isNotEmpty() }.joinToString(" · ")
        return if (t.length > 40) t.take(40) + "…" else t
    }

    /** 보낸 사람마다 알림 한 개: 5분 안에 보낸 문자를 모아 "짜요짜요 · 문자 4건 받음" + 펼치면 시각·내용 줄 목록.
     *  누르면 그 사람 전표를 엶 (웹도 같은 사람 5분 안 문자를 한 전표로 합침) */
    private const val WINDOW = 5 * 60_000L
    private const val K_LOG = "notilog2"

    private fun who(o: JSONObject): String {
        val n = o.optString("sender_name").replace(Regex("[\\u2066-\\u2069\\u200e\\u200f]"), "").trim()
        return if (n.isNotEmpty()) n else o.optString("sender").trim()
    }

    /** 웹 전표의 보낸 사람 열쇠와 같은 규칙: 번호 끝 8자리, 번호가 없으면 n:이름 */
    private fun keyOf(o: JSONObject): String {
        val d = o.optString("sender").filter { it.isDigit() }
        if (d.length >= 8) return d.takeLast(8)
        val n = o.optString("sender_name").replace(Regex("[\\u2066-\\u2069\\u200e\\u200f]"), "").trim()
        return if (n.isNotEmpty()) "n:$n" else ""
    }

    fun sent(ctx: Context, items: List<JSONObject>) {
        val p = ctx.applicationContext.getSharedPreferences("nm_noti", Context.MODE_PRIVATE)
        val now = System.currentTimeMillis()
        val all = try { JSONObject(p.getString(K_LOG, "{}")) } catch (_: Exception) { JSONObject() }
        val touched = LinkedHashSet<String>()
        for (it in items) {
            val k = keyOf(it)
            val arr = all.optJSONArray(k) ?: JSONArray()
            arr.put(JSONObject().put("w", who(it)).put("b", it.optString("body")).put("at", it.optLong("at", now)).put("t", now))
            all.put(k, arr); touched.add(k)
        }
        // 5분 지난 줄 버림
        val clean = JSONObject()
        all.keys().forEach { k ->
            val a = all.optJSONArray(k) ?: return@forEach
            val keep = JSONArray()
            for (i in 0 until a.length()) { val o = a.optJSONObject(i) ?: continue; if (now - o.optLong("t") < WINDOW) keep.put(o) }
            while (keep.length() > 20) keep.remove(0)
            if (keep.length() > 0) clean.put(k, keep)
        }
        p.edit().putString(K_LOG, clean.toString()).apply()
        val fmt = SimpleDateFormat("HH:mm", Locale.KOREA)
        for (k in touched) {
            val a = clean.optJSONArray(k) ?: continue
            val list = (0 until a.length()).mapNotNull { a.optJSONObject(it) }
            if (list.isEmpty()) continue
            val name = list.last().optString("w").ifBlank { "보낸 사람 모름" }
            val lines = list.map { fmt.format(Date(it.optLong("at"))) + "  " + firstLine(it.optString("b")) }
            show(ctx, "$name · 문자 ${list.size}건 받음", lines.last(), 30 * 60_000L, true, lines, k)
        }
    }

    fun waitingNet(ctx: Context, pending: Int) =
        show(ctx, "보내기 대기 ${pending}건", "인터넷이 연결되면 자동으로 보냅니다", 0)

    fun needLogin(ctx: Context, pending: Int) =
        show(ctx, "로그인 필요 · 대기 ${pending}건", "앱을 한 번 열어 로그인하면 보냅니다", 0)

    private fun show(ctx: Context, title: String, text: String, timeout: Long, toInbox: Boolean = false, lines: List<String> = emptyList(), from: String? = null) {
        try {
            if (!allowed(ctx)) return
            channel(ctx)
            val nid = if (from == null) ID else 7100 + Math.floorMod(from.hashCode(), 800)
            val open = PendingIntent.getActivity(ctx, nid,
                Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                    .putExtra(MainActivity.EXTRA_INBOX, toInbox)
                    .putExtra(MainActivity.EXTRA_FROM, from ?: ""),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            val b = NotificationCompat.Builder(ctx, CH)
                .setSmallIcon(R.drawable.ic_fg)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(if (lines.isEmpty()) NotificationCompat.BigTextStyle().bigText(text) else NotificationCompat.InboxStyle().also { st ->
                    st.setBigContentTitle(title)
                    lines.takeLast(7).forEach { st.addLine(it) }
                    if (lines.size > 7) st.setSummaryText("외 ${lines.size - 7}건 · 눌러서 전표 확인") else st.setSummaryText("눌러서 전표 확인")
                })
                .setPriority(NotificationCompat.PRIORITY_LOW)
                .setOnlyAlertOnce(true)
                .setSilent(true)
                .setAutoCancel(true)
                .setContentIntent(open)
            if (timeout > 0) b.setTimeoutAfter(timeout)
            NotificationManagerCompat.from(ctx).notify(nid, b.build())
        } catch (_: SecurityException) {
        } catch (_: Exception) {}
    }
}
