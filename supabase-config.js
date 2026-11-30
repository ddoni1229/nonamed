/* Supabase 연결 정보 — 2단계에서 값만 바꾸면 됩니다.
   Supabase 대시보드 › Project Settings › API 에서 복사:
   - Project URL      → url
   - anon public key  → anonKey   (공개용 키라 여기 넣어도 안전. service_role 키는 절대 넣지 마세요)
   비워 두면 지금처럼 브라우저 저장(localStorage)으로 동작합니다. */
window.NM_SUPABASE = {
  url: "https://sadynyljcngzwihchrko.supabase.co",
  anonKey: "sb_publishable_TegEO9_NIvVbjKJ2HcVBlQ_KzVlLE2I",
  billing: false, // 실제 결제(PG) 연동 후 true — 그 전에는 무료 체험 만료 잠금·카드 등록 화면을 띄우지 않음
};
