package kr.nonamed.app

import android.content.Context
import android.graphics.Color
import android.os.SystemClock
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricManager.Authenticators.BIOMETRIC_WEAK
import androidx.biometric.BiometricManager.Authenticators.DEVICE_CREDENTIAL
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity

/**
 * 앱 잠금 — 앱을 열 때(또는 1분 넘게 다른 앱에 있다 돌아올 때) 지문·얼굴·폰 잠금(PIN·패턴)으로 확인
 *  - 로그인은 그대로 유지, 문자 받기(알림 읽기)도 잠금과 상관없이 계속
 *  - 폰에 잠금(PIN 등)이 없으면 잠그지 않음
 *  - 사진 고르기·카메라처럼 앱이 직접 연 화면에서 돌아올 때는 잠그지 않음
 */
class NmLock(private val act: FragmentActivity, private val root: FrameLayout) {
    private var overlay: View? = null
    private var authing = false
    private var stoppedAt = 0L
    private var unlockedOnce = false
    var skipNext = false

    private val prefs = act.getSharedPreferences("nm_app", Context.MODE_PRIVATE)
    var enabled: Boolean
        get() = prefs.getBoolean("lock", true)
        set(v) { prefs.edit().putBoolean("lock", v).apply(); if (!v) hide() }

    private val auth = BIOMETRIC_WEAK or DEVICE_CREDENTIAL
    fun available(): Boolean = BiometricManager.from(act).canAuthenticate(auth) == BiometricManager.BIOMETRIC_SUCCESS

    fun onStop() { if (!authing) stoppedAt = SystemClock.elapsedRealtime() }

    fun onResume() {
        if (authing) return
        if (skipNext) { skipNext = false; return }
        if (!enabled || !available()) { hide(); return }
        val away = SystemClock.elapsedRealtime() - stoppedAt
        if (!unlockedOnce || (stoppedAt > 0 && away > 60_000)) { show(); prompt() }
    }

    private fun show() {
        if (overlay != null) return
        val box = LinearLayout(act).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.WHITE)
            isClickable = true   // 뒤 화면 못 누르게
            addView(TextView(act).apply {
                text = "n."
                textSize = 44f
                setTextColor(Color.parseColor("#111111"))
                gravity = Gravity.CENTER
            })
            addView(TextView(act).apply {
                text = "잠겨 있습니다"
                textSize = 16f
                setTextColor(Color.parseColor("#6B6B6B"))
                gravity = Gravity.CENTER
                setPadding(0, 16, 0, 40)
            })
            addView(Button(act).apply {
                text = "잠금 풀기"
                setOnClickListener { prompt() }
            })
        }
        root.addView(box, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        overlay = box
    }

    private fun hide() {
        overlay?.let { root.removeView(it) }
        overlay = null
    }

    private fun prompt() {
        if (authing) return
        authing = true
        val bp = BiometricPrompt(act, ContextCompat.getMainExecutor(act), object : BiometricPrompt.AuthenticationCallback() {
            override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                authing = false; unlockedOnce = true; stoppedAt = 0L; hide()
            }
            override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                authing = false   // 취소 → 잠금 화면에 남음 ([잠금 풀기]로 다시)
            }
        })
        try {
            bp.authenticate(BiometricPrompt.PromptInfo.Builder()
                .setTitle("nonamed 잠금 풀기")
                .setSubtitle("지문·얼굴 또는 폰 잠금으로 확인")
                .setAllowedAuthenticators(auth)
                .build())
        } catch (_: Exception) { authing = false; hide() }
    }
}
