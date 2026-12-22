package kr.nonamed.app

import android.app.Notification
import android.os.Bundle
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification

/**
 * 문자·카카오톡 알림 → 받은 주문함(nm_inbox)
 *  웹 매출 화면이 열리면 받은 주문함을 가져가 '확인필요' 전표로 만듦
 *  (주문으로 안 보이는 글은 웹에서 버림)
 */
class NmNotiService : NotificationListenerService() {

    companion object {
        val SMS_APPS = setOf(
            "com.samsung.android.messaging",
            "com.google.android.apps.messaging",
            "com.android.mms",
            "com.android.messaging",
            "com.lge.message",
        )
        const val KAKAO = "com.kakao.talk"
    }

    override fun onListenerConnected() {
        super.onListenerConnected()
        NmInbox.flush(this)
    }

    override fun onNotificationPosted(sbn: StatusBarNotification) {
        try { handle(sbn) } catch (_: Exception) {}
    }

    private fun handle(sbn: StatusBarNotification) {
        val pkg = sbn.packageName ?: return
        val source = when {
            pkg in SMS_APPS -> "sms"
            pkg == KAKAO -> "kakao"
            else -> return
        }
        val n = sbn.notification ?: return
        if ((n.flags and Notification.FLAG_GROUP_SUMMARY) != 0) return
        if ((n.flags and Notification.FLAG_ONGOING_EVENT) != 0) return
        val ex: Bundle = n.extras ?: return

        val title = ex.getCharSequence(Notification.EXTRA_TITLE)?.toString()?.trim().orEmpty()
        var body = ex.getCharSequence(Notification.EXTRA_BIG_TEXT)?.toString()?.trim().orEmpty()
        if (body.isBlank()) body = ex.getCharSequence(Notification.EXTRA_TEXT)?.toString()?.trim().orEmpty()
        // 대화형 알림(MessagingStyle)은 마지막 메시지 전체
        val msgs = ex.getParcelableArray(Notification.EXTRA_MESSAGES)
        if (msgs != null && msgs.isNotEmpty()) {
            val last = msgs.last() as? Bundle
            val t = last?.getCharSequence("text")?.toString()?.trim()
            if (!t.isNullOrBlank()) body = t
        }
        if (body.isBlank()) return
        if (Regex("^\\d+개의 (새|읽지 않은) (메시지|대화)").containsMatchIn(body)) return

        // 카톡 단톡방: 제목 = 보낸 사람, 부제목 = 방 이름
        val room = ex.getCharSequence(Notification.EXTRA_SUB_TEXT)?.toString()?.trim().orEmpty()
        val senderName = if (source == "kakao" && room.isNotBlank()) "$room · $title" else title
        val digits = title.replace(Regex("[^0-9]"), "")
        val sender = if (digits.length >= 8 && digits.length >= title.replace(Regex("[\\s\\-()+]"), "").length - 1) digits else ""

        val dedup = pkg + "|" + title + "|" + body.hashCode() + "|" + (sbn.postTime / 60_000)
        NmInbox.add(this, source, sender, senderName, body, sbn.postTime, dedup)
    }
}
