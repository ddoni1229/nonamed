import Foundation
import UIKit

/**
 * 받은 주문함(nm_inbox) 보내기 — 안드로이드 NmInbox 와 같은 방식
 *  - 기기 출입증(이 폰 전용 비밀값): 웹이 로그인·회사가 정해질 때 발급해 넘겨줌, 로그아웃이면 폐기
 *  - 보내기 = rpc/nm_inbox_push (공개키 + 출입증, 로그인 토큰 필요 없음)
 *  - 못 보내면 폰에 쌓아 두고 앱을 열 때 다시 보냄
 */
final class NmStore {
    static let shared = NmStore()
    private let ud = UserDefaults.standard
    private let kDevice = "nm.device", kQueue = "nm.queue", kLock = "nm.lock", kDesktop = "nm.desktop"
    private let lock = NSLock()

    // ── 기기 출입증 ──
    var device: [String: Any]? {
        guard let s = ud.string(forKey: kDevice), let d = s.data(using: .utf8),
              let o = try? JSONSerialization.jsonObject(with: d) as? [String: Any],
              (o["secret"] as? String)?.isEmpty == false, (o["url"] as? String)?.isEmpty == false else { return nil }
        return o
    }
    func setDevice(_ json: String) { ud.set(json, forKey: kDevice); flush() }
    func deviceInfo() -> [String: Any] {
        guard let d = device else { return ["has": false] }
        return ["has": true, "cid": d["cid"] ?? "", "uid": d["uid"] ?? ""]
    }
    func revokeDevice() {
        guard let d = device else { return }
        ud.removeObject(forKey: kDevice)
        post(d, path: "/rest/v1/rpc/nm_device_revoke", body: ["p_secret": d["secret"] ?? ""]) { _, _ in }
    }

    // ── 설정 ──
    var lockOn: Bool { get { ud.object(forKey: kLock) as? Bool ?? true } set { ud.set(newValue, forKey: kLock) } }
    var desktop: Bool { get { ud.bool(forKey: kDesktop) } set { ud.set(newValue, forKey: kDesktop) } }

    // ── 받은 주문함 ──
    var pending: Int { (ud.array(forKey: kQueue) ?? []).count }

    /// 한 건 넣고 보내기. 결과 문장을 돌려줌(단축어 알림용)
    func push(source: String, sender: String, body: String) async -> String {
        let text = body.trimmingCharacters(in: .whitespacesAndNewlines)
        if text.isEmpty { return "보낼 내용이 없습니다" }
        let minute = Int(Date().timeIntervalSince1970 / 60)
        let item: [String: Any] = [
            "p_source": source, "p_sender": digits(sender).count >= 8 ? digits(sender) : "",
            "p_sender_name": digits(sender).count >= 8 ? "" : sender,
            "p_body": text, "p_received_at": ISO8601DateFormatter().string(from: Date()),
            "p_dedup": "ios|\(sender)|\(text.hashValue)|\(minute)"
        ]
        enqueue(item)
        let r = await flushAsync()
        if r.sent > 0 && r.left == 0 { return "nonamed 받은 주문함에 넣었습니다" }
        if device == nil { return "nonamed 앱을 열어 로그인해 주세요 (대기 \(r.left)건)" }
        return "보내기 대기 \(r.left)건 · 인터넷이 연결되면 앱을 열 때 보냅니다"
    }

    func flush() { Task { _ = await flushAsync() } }

    private var busy = false
    private func flushAsync() async -> (sent: Int, left: Int) {
        lock.lock(); if busy { lock.unlock(); return (0, pending) }; busy = true; lock.unlock()
        defer { lock.lock(); busy = false; lock.unlock() }
        var sent = 0
        while let first = (ud.array(forKey: kQueue) as? [[String: Any]])?.first {
            guard let d = device else { break }
            var body = first; body["p_secret"] = d["secret"] ?? ""
            let (code, text) = await postAsync(d, path: "/rest/v1/rpc/nm_inbox_push", body: body)
            if (200..<300).contains(code) {
                if text.contains("revoked") { ud.removeObject(forKey: kDevice); break }
                dropFirst(); sent += 1
            } else if code == 400 || code == 422 { dropFirst() }
            else { break }
        }
        return (sent, pending)
    }

    private func enqueue(_ item: [String: Any]) {
        lock.lock(); defer { lock.unlock() }
        var q = (ud.array(forKey: kQueue) as? [[String: Any]]) ?? []
        if q.contains(where: { ($0["p_dedup"] as? String) == (item["p_dedup"] as? String) }) { return }
        q.append(item); if q.count > 500 { q.removeFirst(q.count - 500) }
        ud.set(q, forKey: kQueue)
    }
    private func dropFirst() {
        lock.lock(); defer { lock.unlock() }
        var q = (ud.array(forKey: kQueue) as? [[String: Any]]) ?? []
        if !q.isEmpty { q.removeFirst() }
        ud.set(q, forKey: kQueue)
    }

    private func digits(_ s: String) -> String { s.filter { $0.isNumber } }

    private func request(_ d: [String: Any], path: String, body: [String: Any]) -> URLRequest? {
        guard let base = d["url"] as? String, let key = d["key"] as? String, let url = URL(string: base + path),
              let data = try? JSONSerialization.data(withJSONObject: body) else { return nil }
        var r = URLRequest(url: url, timeoutInterval: 15)
        r.httpMethod = "POST"
        r.setValue(key, forHTTPHeaderField: "apikey")
        r.setValue("application/json", forHTTPHeaderField: "Content-Type")
        r.httpBody = data
        return r
    }
    private func postAsync(_ d: [String: Any], path: String, body: [String: Any]) async -> (Int, String) {
        guard let r = request(d, path: path, body: body) else { return (-1, "") }
        do {
            let (data, resp) = try await URLSession.shared.data(for: r)
            return ((resp as? HTTPURLResponse)?.statusCode ?? -1, String(data: data, encoding: .utf8) ?? "")
        } catch { return (-1, "") }
    }
    private func post(_ d: [String: Any], path: String, body: [String: Any], done: @escaping (Int, String) -> Void) {
        Task { let r = await postAsync(d, path: path, body: body); done(r.0, r.1) }
    }

    static var model: String { "\(UIDevice.current.model) iOS \(UIDevice.current.systemVersion)" }
}
