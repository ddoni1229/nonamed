import AppIntents

/**
 * 단축어 동작 "nonamed로 주문 보내기"
 *  아이폰은 앱이 문자를 직접 읽을 수 없어서, 단축어 자동화(메시지를 받으면 → 이 동작)로 받은 주문함에 넣음.
 *  공유 시트용 단축어에서도 씀(문자·카톡 글을 골라 [공유] → 단축어).
 */
@available(iOS 16.0, *)
struct SendOrderIntent: AppIntent {
    static var title: LocalizedStringResource = "nonamed로 주문 보내기"
    static var description = IntentDescription("받은 문자·메시지 내용을 nonamed 받은 주문함에 넣습니다. 매출 화면에서 '확인필요' 전표로 들어옵니다.")
    static var openAppWhenRun: Bool = false

    @Parameter(title: "내용")
    var text: String

    @Parameter(title: "보낸 사람")
    var sender: String?

    func perform() async throws -> some IntentResult & ProvidesDialog {
        let msg = await NmStore.shared.push(source: "sms", sender: sender ?? "", body: text)
        return .result(dialog: "\(msg)")
    }
}
