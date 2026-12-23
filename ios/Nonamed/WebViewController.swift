import UIKit
import WebKit
import LocalAuthentication

/**
 * nonamed iOS — 웹 화면(https://ddoni1229.github.io/nonamed/)을 그대로 띄우는 앱
 *  - 로그인 유지, 뒤로 스와이프, 사진·카메라 올리기, 엑셀 내려받기(공유 시트)
 *  - 웹 ↔ 앱 다리 window.NmApp (안드로이드와 같은 이름): 로그인 정보·기기 출입증·앱 잠금·PC 화면
 *  - 앱 잠금: 앱을 열 때·1분 넘게 나갔다 돌아올 때 Face ID·Touch ID·암호
 */
final class WebViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, WKDownloadDelegate {
    static let site = "https://ddoni1229.github.io/nonamed/"
    private var web: WKWebView!
    private var lockView: UIView?
    private var authing = false
    private var unlockedOnce = false
    private var leftAt: Date?
    private var downloadURL: URL?

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .white

        let cfg = WKWebViewConfiguration()
        cfg.websiteDataStore = .default()
        cfg.allowsInlineMediaPlayback = true
        let ucc = WKUserContentController()
        ucc.add(self, name: "nm")
        ucc.addUserScript(WKUserScript(source: bridgeScript(), injectionTime: .atDocumentStart, forMainFrameOnly: true))
        cfg.userContentController = ucc
        cfg.applicationNameForUserAgent = "nonamedApp/1"

        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.allowsBackForwardNavigationGestures = true
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            web.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
        ])
        web.load(URLRequest(url: URL(string: Self.site + "login.html")!))

        NotificationCenter.default.addObserver(self, selector: #selector(didEnterBackground), name: UIApplication.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(willEnterForeground), name: UIApplication.willEnterForegroundNotification, object: nil)
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        checkLock()
    }

    // ── 웹 ↔ 앱 다리 ──
    private func bridgeScript() -> String {
        let s = NmStore.shared
        let state: [String: Any] = [
            "device": s.deviceInfo(), "model": NmStore.model,
            "lockOn": s.lockOn && lockAvailable(), "lockAvailable": lockAvailable(), "pending": s.pending,
        ]
        let json = (try? JSONSerialization.data(withJSONObject: state)).flatMap { String(data: $0, encoding: .utf8) } ?? "{}"
        return """
        (function(){
          window.__nmNative = \(json);
          function post(m, a){ try { window.webkit.messageHandlers.nm.postMessage({ m: m, a: a === undefined ? null : a }); } catch (e) {} }
          var N = function(){ return window.__nmNative || {}; };
          window.NmApp = {
            setSession: function(j){ post("setSession", j); },
            deviceInfo: function(){ return JSON.stringify(N().device || { has: false }); },
            setDevice: function(j){ try { var o = JSON.parse(j); N().device = { has: true, cid: o.cid, uid: o.uid }; } catch (e) {} post("setDevice", j); },
            revokeDevice: function(){ N().device = { has: false }; post("revokeDevice"); },
            model: function(){ return N().model || "iPhone"; },
            lockOn: function(){ return !!N().lockOn; },
            lockAvailable: function(){ return !!N().lockAvailable; },
            setLock: function(v){ N().lockOn = !!v; post("setLock", !!v); },
            setDesktop: function(v){ post("setDesktop", !!v); },
            notiEnabled: function(){ return false; },
            openNotiSettings: function(){},
            pending: function(){ return N().pending || 0; }
          };
        })();
        """
    }

    func userContentController(_ uc: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let o = message.body as? [String: Any], let m = o["m"] as? String else { return }
        let a = o["a"]
        switch m {
        case "setDevice": if let j = a as? String { NmStore.shared.setDevice(j) }
        case "revokeDevice": NmStore.shared.revokeDevice()
        case "setLock": NmStore.shared.lockOn = (a as? Bool) ?? true
        case "setDesktop": NmStore.shared.desktop = (a as? Bool) ?? false
        case "setSession": NmStore.shared.flush()
        default: break
        }
    }

    // ── 이동: 우리 사이트만 앱 안에서, 나머지는 사파리로. 내려받기는 공유 시트 ──
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if action.shouldPerformDownload { decisionHandler(.download); return }
        if let url = action.request.url, let scheme = url.scheme?.lowercased() {
            if scheme == "tel" || scheme == "mailto" || scheme == "sms" { UIApplication.shared.open(url); decisionHandler(.cancel); return }
            if (scheme == "http" || scheme == "https"), action.targetFrame?.isMainFrame != false,
               !(url.host ?? "").contains("ddoni1229.github.io"), !(url.host ?? "").contains("supabase.co") {
                UIApplication.shared.open(url); decisionHandler(.cancel); return
            }
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, decidePolicyFor response: WKNavigationResponse, decisionHandler: @escaping (WKNavigationResponsePolicy) -> Void) {
        decisionHandler(response.canShowMIMEType ? .allow : .download)
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }
    func webView(_ webView: WKWebView, navigationResponse: WKNavigationResponse, didBecome download: WKDownload) { download.delegate = self }

    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping (URL?) -> Void) {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(suggestedFilename)
        try? FileManager.default.removeItem(at: url)
        downloadURL = url
        completionHandler(url)
    }

    func downloadDidFinish(_ download: WKDownload) {
        guard let url = downloadURL else { return }
        let vc = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        vc.popoverPresentationController?.sourceView = view
        vc.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        present(vc, animated: true)
    }

    // 새 창(target=_blank) → 같은 화면에서
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if action.targetFrame == nil, let url = action.request.url { webView.load(URLRequest(url: url)) }
        return nil
    }

    // 웹의 alert·confirm
    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "확인", style: .default) { _ in completionHandler() })
        present(a, animated: true)
    }
    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "취소", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "확인", style: .default) { _ in completionHandler(true) })
        present(a, animated: true)
    }

    // ── 앱 잠금 ──
    private func lockAvailable() -> Bool {
        var err: NSError?
        return LAContext().canEvaluatePolicy(.deviceOwnerAuthentication, error: &err)
    }
    @objc private func didEnterBackground() { if !authing { leftAt = Date() } }
    @objc private func willEnterForeground() { checkLock(); NmStore.shared.flush() }

    private func checkLock() {
        guard !authing else { return }
        guard NmStore.shared.lockOn, lockAvailable() else { hideLock(); return }
        let away = leftAt.map { Date().timeIntervalSince($0) } ?? 0
        if !unlockedOnce || away > 60 { showLock(); unlock() }
    }

    private func showLock() {
        if lockView != nil { return }
        let v = UIView(frame: view.bounds)
        v.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        v.backgroundColor = .white
        let logo = UILabel(); logo.text = "n."; logo.font = .systemFont(ofSize: 48, weight: .heavy); logo.textColor = UIColor(white: 0.07, alpha: 1)
        let sub = UILabel(); sub.text = "잠겨 있습니다"; sub.font = .systemFont(ofSize: 16); sub.textColor = .gray
        let btn = UIButton(type: .system); btn.setTitle("잠금 풀기", for: .normal); btn.titleLabel?.font = .systemFont(ofSize: 17, weight: .semibold)
        btn.addTarget(self, action: #selector(unlockTapped), for: .touchUpInside)
        let st = UIStackView(arrangedSubviews: [logo, sub, btn]); st.axis = .vertical; st.alignment = .center; st.spacing = 14
        st.translatesAutoresizingMaskIntoConstraints = false
        v.addSubview(st)
        NSLayoutConstraint.activate([st.centerXAnchor.constraint(equalTo: v.centerXAnchor), st.centerYAnchor.constraint(equalTo: v.centerYAnchor)])
        view.addSubview(v)
        lockView = v
    }
    private func hideLock() { lockView?.removeFromSuperview(); lockView = nil }
    @objc private func unlockTapped() { unlock() }

    private func unlock() {
        guard !authing else { return }
        authing = true
        let ctx = LAContext()
        ctx.localizedCancelTitle = "취소"
        ctx.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: "nonamed 잠금 풀기") { ok, _ in
            DispatchQueue.main.async {
                self.authing = false
                if ok { self.unlockedOnce = true; self.leftAt = nil; self.hideLock() }
            }
        }
    }
}
