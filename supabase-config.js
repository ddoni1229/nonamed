/* Supabase 연결 정보 — nonamed 전용 프로젝트 (서울, ap-northeast-2).
   Supabase 대시보드 › Project Settings › API 에서 복사:
   - Project URL      → url
   - anon public key  → anonKey   (공개용 키라 여기 넣어도 안전. service_role 키는 절대 넣지 마세요)
   비워 두면 지금처럼 브라우저 저장(localStorage)으로 동작합니다. */
window.NM_SUPABASE = {
  url: "https://dsbxlwixoicjfachanbf.supabase.co",
  anonKey: "sb_publishable_PX7stL4rxJdax1nR69Z--A_PZBRe02D",
  // 앱(안드로이드) 안에 넣은 화면도 실제 서버에 연결
  liveHosts: ["appassets.androidplatform.net"],
  // 인증·비밀번호 재설정 메일의 링크가 열릴 주소 (앱 안 주소는 밖에서 열 수 없으니 항상 웹 주소로)
  siteUrl: "https://ddoni1229.github.io/nonamed/",
  billing: false, // 실제 결제(PG) 연동 후 true — 그 전에는 무료 체험 만료 잠금·카드 등록 화면을 띄우지 않음
};
