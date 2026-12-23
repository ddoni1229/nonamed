package kr.nonamed.app

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.provider.MediaStore
import android.view.ViewGroup
import android.app.AlertDialog
import android.content.ComponentName
import android.provider.Settings
import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.fragment.app.FragmentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import java.io.File

/**
 * nonamed 앱 1단계 — 웹 화면 감싸기
 *  - nonamed 사이트(github.io)는 앱 안에서, 그 밖의 주소(전화·문자·외부 링크)는 바깥 앱으로
 *  - 사진 첨부: 갤러리 + 카메라 촬영
 *  - 뒤로가기: 웹 뒤로 → 더 없으면 앱 종료
 *  - 상단 상태바·하단 내비게이션바·키보드에 화면이 가리지 않게 여백
 * 3단계 — 문자·카톡 알림 → 받은 주문함(nm_inbox) → 웹 매출 '확인필요'
 *  - 웹이 NmApp.setSession(...) 으로 로그인 정보를 넘겨줌
 *  - 알림 접근 허용이 안 돼 있으면 처음 한 번 물어봄
 */
class MainActivity : FragmentActivity() {

    companion object {
        const val START_URL = "https://ddoni1229.github.io/nonamed/login.html"
        const val INBOX_URL = "https://ddoni1229.github.io/nonamed/%EB%A7%A4%EC%B6%9C%EA%B4%80%EB%A6%AC.html?inbox=1"   // 매출관리.html?inbox=1
        const val EXTRA_INBOX = "nm_open_inbox"
        const val EXTRA_FROM = "nm_open_from"   // 보낸 사람(번호 끝 8자리 또는 n:이름) — 그 사람 전표를 엶
        fun inboxUrl(i: Intent?): String { val f = i?.getStringExtra(EXTRA_FROM).orEmpty(); return if (f.isEmpty()) INBOX_URL else INBOX_URL + "&from=" + android.net.Uri.encode(f) }
        const val HOME_URL = "https://ddoni1229.github.io/nonamed/dashboard.html"
        const val SITE_HOST = "ddoni1229.github.io"
        const val SITE_PATH = "/nonamed"
    }

    private lateinit var web: WebView
    private lateinit var lock: NmLock
    private var fileCallback: ValueCallback<Array<Uri>>? = null
    private var cameraUri: Uri? = null

    /** 파일 고르기(갤러리·카메라) 결과 → 웹으로 */
    private val pickFile = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { res ->
        val cb = fileCallback ?: return@registerForActivityResult
        fileCallback = null
        if (res.resultCode != RESULT_OK) {
            cb.onReceiveValue(null)
            return@registerForActivityResult
        }
        val data = res.data
        val clip = data?.clipData
        val uris: Array<Uri>? = when {
            clip != null -> Array(clip.itemCount) { i -> clip.getItemAt(i).uri }
            data?.data != null -> arrayOf(data.data!!)
            cameraUri != null -> arrayOf(cameraUri!!)   // 카메라로 찍은 경우
            else -> null
        }
        cb.onReceiveValue(uris)
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val root = FrameLayout(this)
        web = WebView(this)
        root.addView(web, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        setContentView(root)
        lock = NmLock(this, root)

        // 상태바·내비게이션바·키보드만큼 여백
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime())
            v.setPadding(b.left, b.top, b.right, b.bottom)
            insets
        }

        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true                 // localStorage (화면 설정·전표 저장)
            cacheMode = WebSettings.LOAD_DEFAULT
            mediaPlaybackRequiresUserGesture = true
            textZoom = 100                           // 폰 글꼴 크기 설정에 화면이 깨지지 않게
            useWideViewPort = true                   // 화면의 viewport 설정을 따름 (PC 화면으로 보기 = 폭 1280)
            loadWithOverviewMode = true
            displayZoomControls = false
            builtInZoomControls = true
            setSupportZoom(getSharedPreferences("nm_app", MODE_PRIVATE).getBoolean("desktop", false))   // PC 화면일 때만 손가락 확대
            userAgentString = "$userAgentString nonamedApp/1"
        }
        web.addJavascriptInterface(Bridge(), "NmApp")
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true)

        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val uri = request.url
                val inSite = (uri.scheme == "https" && uri.host == SITE_HOST && (uri.path ?: "").startsWith(SITE_PATH))
                if (inSite) return false
                // 전화·문자·메일·외부 링크 → 바깥 앱
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, uri))
                    true
                } catch (e: ActivityNotFoundException) {
                    true
                }
            }
        }

        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView,
                callback: ValueCallback<Array<Uri>>,
                params: FileChooserParams
            ): Boolean {
                fileCallback?.onReceiveValue(null)
                fileCallback = callback
                cameraUri = null

                val content = params.createIntent().apply {
                    if (params.mode == FileChooserParams.MODE_OPEN_MULTIPLE) putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                }
                val extras = mutableListOf<Intent>()
                val wantsImage = params.acceptTypes.isEmpty() || params.acceptTypes.any { it.isBlank() || it.startsWith("image") }
                if (wantsImage) {
                    try {
                        val dir = File(cacheDir, "images").apply { mkdirs() }
                        val file = File(dir, "cap_${System.currentTimeMillis()}.jpg")
                        val uri = FileProvider.getUriForFile(this@MainActivity, "$packageName.files", file)
                        cameraUri = uri
                        extras += Intent(MediaStore.ACTION_IMAGE_CAPTURE).apply {
                            putExtra(MediaStore.EXTRA_OUTPUT, uri)
                            addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_READ_URI_PERMISSION)
                        }
                    } catch (_: Exception) { cameraUri = null }
                }
                val chooser = Intent.createChooser(content, "파일 선택").apply {
                    if (extras.isNotEmpty()) putExtra(Intent.EXTRA_INITIAL_INTENTS, extras.toTypedArray())
                }
                return try {
                    lock.skipNext = true   // 사진·카메라에서 돌아올 때 잠그지 않음
                    pickFile.launch(chooser)
                    true
                } catch (e: ActivityNotFoundException) {
                    fileCallback = null
                    false
                }
            }
        }

        // 뒤로가기: 웹 뒤로 → 더 없으면 종료
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                // 1) 웹에 열린 창(전표 입력·시트·팝업)이 있으면 그것부터 닫음
                web.evaluateJavascript("(window.nmBack && window.nmBack()) ? '1' : '0'") { r ->
                    if (r != null && r.contains("1")) return@evaluateJavascript
                    val url = web.url ?: ""
                    when {
                        web.canGoBack() -> web.goBack()
                        // 2) 알림으로 바로 들어온 화면 등 이전 화면이 없으면 대시보드로
                        url.contains(SITE_HOST) && !url.contains("dashboard.html") && !url.contains("login.html") -> web.loadUrl(HOME_URL)
                        // 3) 대시보드에서 뒤로 → 앱을 끄지 않고 뒤로 보냄
                        else -> moveTaskToBack(true)
                    }
                }
            }
        })

        if (intent?.getBooleanExtra(EXTRA_INBOX, false) == true) web.loadUrl(inboxUrl(intent))
        else if (savedInstanceState != null) web.restoreState(savedInstanceState) else web.loadUrl(START_URL)
    }

    /** 알림을 눌러 들어옴(앱이 이미 열려 있을 때) → 매출 화면에서 받은 주문 전표 열기 */
    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        if (intent.getBooleanExtra(EXTRA_INBOX, false)) web.loadUrl(inboxUrl(intent))
    }

    /** 웹 → 앱 */
    inner class Bridge {
        @JavascriptInterface fun setSession(json: String) { NmInbox.setSession(applicationContext, json) }
        @JavascriptInterface fun notiEnabled(): Boolean = notiAllowed()
        @JavascriptInterface fun openNotiSettings() { runOnUiThread { openNotiAccess() } }
        @JavascriptInterface fun pending(): Int = NmInbox.pendingCount(applicationContext)
        @JavascriptInterface fun setDesktop(on: Boolean) {
            getSharedPreferences("nm_app", MODE_PRIVATE).edit().putBoolean("desktop", on).apply()
            runOnUiThread { web.settings.setSupportZoom(on) }
        }
        @JavascriptInterface fun model(): String = (Build.MANUFACTURER.replaceFirstChar { it.uppercase() } + " " + Build.MODEL).trim()
        @JavascriptInterface fun lockOn(): Boolean = lock.enabled && lock.available()
        @JavascriptInterface fun lockAvailable(): Boolean = lock.available()
        @JavascriptInterface fun setLock(on: Boolean) { runOnUiThread { lock.enabled = on } }
        @JavascriptInterface fun deviceInfo(): String = NmInbox.deviceInfo(applicationContext)
        @JavascriptInterface fun setDevice(json: String) { NmInbox.setDevice(applicationContext, json) }
        @JavascriptInterface fun revokeDevice() { NmInbox.revokeDevice(applicationContext) }
    }

    private fun notiAllowed(): Boolean {
        val flat = Settings.Secure.getString(contentResolver, "enabled_notification_listeners") ?: return false
        val me = ComponentName(this, NmNotiService::class.java).flattenToString()
        return flat.split(":").any { it.equals(me, ignoreCase = true) }
    }

    private fun openNotiAccess() {
        try { startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)) } catch (_: Exception) {}
    }

    /** 안드로이드 13+: 결과 알림을 띄우려면 알림 권한 필요 */
    private val notiPerm = registerForActivityResult(ActivityResultContracts.RequestPermission()) { }

    override fun onStop() {
        super.onStop()
        lock.onStop()
    }

    override fun onResume() {
        super.onResume()
        lock.onResume()
        NmInbox.flush(this)
        val pref = getSharedPreferences("nm_app", MODE_PRIVATE)
        if (Build.VERSION.SDK_INT >= 33 && notiAllowed() && !pref.getBoolean("post_asked", false)
            && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            pref.edit().putBoolean("post_asked", true).apply()
            notiPerm.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
        if (!notiAllowed() && !pref.getBoolean("noti_asked", false)) {
            pref.edit().putBoolean("noti_asked", true).apply()
            AlertDialog.Builder(this)
                .setTitle("문자·카톡 주문 받기")
                .setMessage("문자·카카오톡으로 온 주문을 매출 '확인필요'로 바로 가져오려면 알림 접근을 허용해 주세요.\n\n다음 화면에서 'nonamed'를 켜면 됩니다.")
                .setPositiveButton("허용하러 가기") { _, _ -> openNotiAccess() }
                .setNegativeButton("나중에", null)
                .show()
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    override fun onPause() {
        super.onPause()
        CookieManager.getInstance().flush()
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }
}
