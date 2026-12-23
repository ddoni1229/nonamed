package kr.nonamed.app

import android.content.Context
import androidx.work.Constraints
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.Worker
import androidx.work.WorkerParameters

/** 인터넷이 다시 연결되면 쌓인 문자를 보냄 (앱이 꺼져 있어도) */
class NmFlushWorker(ctx: Context, params: WorkerParameters) : Worker(ctx, params) {
    override fun doWork(): Result {
        NmInbox.flushBlocking(applicationContext)
        return Result.success()
    }

    companion object {
        fun schedule(ctx: Context) {
            try {
                val req = OneTimeWorkRequestBuilder<NmFlushWorker>()
                    .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
                    .build()
                WorkManager.getInstance(ctx.applicationContext).enqueueUniqueWork("nm_flush", ExistingWorkPolicy.KEEP, req)
            } catch (_: Exception) {}
        }
    }
}
