# nonamed 안드로이드 앱

- 웹 화면(https://ddoni1229.github.io/nonamed/)을 감싸는 앱 + 문자·카톡 알림 → 받은 주문함(nm_inbox)
- `android/` 가 바뀌어 main 에 올라가면 GitHub Actions 가 APK 를 빌드해 릴리스 `android-latest` 에 올림
  - 폰에서 받기: https://github.com/ddoni1229/nonamed/releases/download/android-latest/nonamed.apk
- 서명: `debug.keystore` = 테스트용 고정 서명(공개). 플레이스토어용 업로드 키는 저장소에 넣지 않고 GitHub Secrets 에 보관할 것
