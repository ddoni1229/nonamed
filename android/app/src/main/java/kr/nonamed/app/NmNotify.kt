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

/**
 * 받은 문자 처리 결과를 폰 알림 한 줄로 (소리 없음, 같은 알림을 계속 고쳐 씀)
 *  - 서버에 보냄 · 감자3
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

    fun sent(ctx: Context, lastBody: String, count: Int, pending: Int) {
        val text = firstLine(lastBody) + (if (count > 1) " 외 ${count - 1}건" else "")
        show(ctx, "주문 문자 받음 · 눌러서 전표 확인" + (if (pending > 0) " (대기 ${pending}건)" else ""), text, 30 * 60_000L, true)
    }

    fun waitingNet(ctx: Context, pending: Int) =
        show(ctx, "보내기 대기 ${pending}건", "인터넷이 연결되면 자동으로 보냅니다", 0)

    fun needLogin(ctx: Context, pending: Int) =
        show(ctx, "로그인 필요 · 대기 ${pending}건", "앱을 한 번 열어 로그인하면 보냅니다", 0)

    private fun show(ctx: Context, title: String, text: String, timeout: Long, toInbox: Boolean = false) {
        try {
            if (!allowed(ctx)) return
            channel(ctx)
            val open = PendingIntent.getActivity(ctx, 0,
                Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                    .putExtra(MainActivity.EXTRA_INBOX, toInbox),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            val b = NotificationCompat.Builder(ctx, CH)
                .setSmallIcon(R.drawable.ic_fg)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(NotificationCompat.BigTextStyle().bigText(text))
                .setPriority(NotificationCompat.PRIORITY_LOW)
                .setOnlyAlertOnce(true)
                .setSilent(true)
                .setAutoCancel(true)
                .setContentIntent(open)
            if (timeout > 0) b.setTimeoutAfter(timeout)
            NotificationManagerCompat.from(ctx).notify(ID, b.build())
        } catch (_: SecurityException) {
        } catch (_: Exception) {}
    }
}
