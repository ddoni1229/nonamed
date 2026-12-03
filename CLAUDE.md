# 하나프로젝트 — 작업 규칙

## 화면 구성
- **매입관리** (`maeip.jsx` / `매입관리.html`) — 기준(마스터) 화면. 새 기능은 보통 여기서 먼저 구현.
- **매출관리** (`매출관리.jsx`) — **maeip.jsx에서 자동 생성**(용어 치환: 매입처→거래처, 매입→매출, purchase→sales, 지급/출금→수금/입금, P-→S-; 매입가·매입단가는 원가 의미로 유지). 매입관리를 고친 뒤 같은 치환으로 재생성하면 동기화됨. 이전 버전: `_backup/매출관리.old.jsx`.
- **품목** (`품목리스트.jsx` + `재고관리.jsx` embedded) — 탭: 품목/현황/변동표/수불부/조정. 재고 탭은 `window.StockApp`(재고관리.jsx, `embedded` 모드)이 렌더. 재고관리.html은 삭제됨.
- **거래처** (`거래처등록.jsx` + `활동관리.jsx`/`활동입력.jsx` embedded) — 탭: 거래처/활동. 활동 탭은 `window.ActivityApp`(활동관리.jsx, `embedded` 모드)이 렌더. 활동관리.html 은 단독 확인용.
- **계정·회사** (`account.jsx`, 모든 앱 화면이 shell.jsx 다음에 로드) — 가입은 개인, 데이터는 회사 단위. `nonamed.companies.v1`(회사·초대코드·구성원·권한), 세션에 companyId/company/role. 상단 사용자 버튼 = `AccountMenu`(구성원 관리·회사 정보·로그아웃). 회사 미지정 세션은 첫 진입 시 `OnboardModal`(새 회사 만들기 / 초대코드로 합류). 권한: 관리자/일반/조회전용 + 메뉴별 입력/조회/숨김.
- **요금** (account.jsx `acBilling`/`PaymentModal`) — 회사 생성 시 7일 무료(trialEnd). 만료 후 결제수단 등록 전까지 전 화면 잠금(관리자=카드 등록 팝업, 그 외=관리자 요청 안내). 회사당 월 정액 `AC_PRICE`(임시 29,000원, VAT 별도). 실제 PG 정기결제는 배포 단계. 테스트: URL `?expire=1`.
- **주문관리** (`주문관리.jsx`), **품목리스트** (`품목리스트.jsx`), **거래처등록** (`거래처등록.jsx`) — 평면 테이블 화면.
- **공통 모듈** (`colconfig.jsx`) — 화면설정/저장된 화면(뷰) 프리셋/토스트/확인팝업/열추가 모달을 모든 화면이 공용으로 사용. 각 HTML이 `colconfig.jsx`를 로드함.
  - 전표(매입·매출) 목록/입력용: `AddColModal`, `ViewPresetMenu`, `SaveViewModal`, `ConfirmModal`, `showToast`, `nextViewCode`
  - 평면 테이블용: `useColConfig`, `ColCfgPopover`, `FlatAddColModal`, `calcFlatCol`
  - 입력화면 우측 "품목 정보 패널" 설정용: `PANEL_FIELD_DEFS`, `panelFieldValue`, `PanelFieldPicker`
  - ★ maeip.jsx(매입관리)도 이제 `colconfig.jsx`를 로드함 — 입력화면 패널이 공통 모듈 사용.

## ★ 핵심 규칙: 매입입력 변경은 전 화면 동시 적용
사용자가 **매입관리(매입입력) 화면**에 기능/UI 변경을 요청하면, 그 변경을 **매출관리·주문관리·품목리스트·거래처등록에도 동시에 같이 적용**한다.
- 공통 UI는 가능하면 `colconfig.jsx`에서 한 번만 고쳐 전 화면에 반영되게 한다.
- 화면별 테이블 구조가 달라 개별 반영이 필요하면 각 파일에 같은 취지로 적용한다.
- 완료 후 각 화면이 콘솔 에러 없이 로드되는지 확인한다.

- **데이터 저장** — 각 화면 목록은 `usePersistedList(NM_LIST_KEY.x)`(colconfig.jsx)로 localStorage 에 저장. 품목·재고는 `NM_LIST_KEY.품목` 하나를 공유. 매입·매출의 PARTNER_MASTER/ITEM_MASTER 는 `syncMasters()`가 거래처·품목 저장소에서 채움(저장소 비었을 때만 샘플 유지).

## ★ 코드 기준 연결 (모든 코드형 공통: 거래처·품목·계정과목·계좌)
- 모든 기록(매입·매출 전표, 입출금, 세금, 활동, 매핑)은 **코드로** 거래처·품목을 기억한다: `partnerCode`, 라인 `code`, 입출금 `jrpartnerCode`·`accountCode`.
- 전표의 거래처·품목 칸 = **코드를 불러온 것**(전표 코드와 별개인 이름이 따로 있지 않음). 이름은 항상 마스터 현재 이름을 따라간다 — 저장 시 `nmWithPCode`/`nmWithICode` 가 맞추고, 마스터가 바뀌면 `nmBackfillCodes()` 가 모든 기록 이름을 다시 맞춘다(`nmWatchMasters`). **집계·원장·잔액·재고·대시보드는 코드로 묶는다.**
- 공통 함수(colconfig.jsx): `nmPK(rec)`·`nmIK(line)`(키), `nmPartnerCode(name)`·`nmItemCode(name)`, `nmWithPCode`, `nmBackfillCodes()`(코드 없는 옛 기록을 이름으로 한 번 채움 — 화면 열 때·마스터 저장 직전), `nmCodeUsed(kind, code)`.
- 새 저장 경로를 만들면 반드시 코드를 함께 저장하고, 비교·묶음은 이름이 아니라 `nmPK`/`nmIK` 로 한다.
- 기록에 쓰인 코드는 마스터에서 바꿀 수 없다(거래처·품목 수정 창에서 막음). 삭제 확인도 코드 기준.

## 휴대폰 목록형 규칙 (shell.jsx 공통, 760px 이하)
- 모든 `.table-card` 표는 휴대폰에서 줄 = 카드. 카드 칸·순서 = 그 화면 [조회] 설정(숨긴 칸 제외). 날짜 묶음 없음.
- 역할: 제목 = 머리 글자가 거래처명/거래처/품목명/품목/이름/제목/계정과목/적요인 첫 칸(없으면 첫 글자 칸), 금액 = 합계/금액/공급가/잔액… 첫 칸(오른쪽 굵게), 상태 = 상태/결과/발행상태/구분, 숨김 = 체크·No·인쇄·tc-go·빈 값('—').
- 새 표를 만들 때 `.table-card > .t-scroll > .t-row.t-head / .t-row` 구조와 `.tc-check` 체크 칸을 지키면 자동 적용.

## 미완료 / 다음 작업
- 그룹1·2 (코드)/(값) 분리 검증 (품목·거래처).
- 대시보드(dashboard.jsx/dashdata.js) 샘플 데이터 → 실데이터 연동(BaaS 예정).
- 샘플 마스터(PARTNER_MASTER/ITEM_MASTER/MGR_MASTER) 완전 제거는 저장소 연동 후.

## ★ 화면 추가·변경 이력 (앱 기본값)
- 이 저장소에서 바꾸는 화면은 **모든 회사 공통 기본값**이다 (업종 템플릿·회사 설정·개인 설정이 그 위에 덧입혀짐).
- 화면을 추가하거나 바꿔서 배포할 때마다 `changelog.json` 의 `entries` **맨 위**에 한 건 추가한다:
  `{ "date": "YYYY-MM-DD HH:MM"(한국시간), "area": "고객 화면"|"운영자 화면"|"기반", "title": 한 줄, "screens": [화면 이름], "items": [바뀐 점] }`
- 화면 단계: ① 앱 기본값(이 저장소) → ② 기본 템플릿(업종 선택 없이 가입) → ③ 업종별 템플릿 → ④ 고객사·개인 설정.
  ①을 바꾸면 ②③은 '바꾸지 않은 부분'이 자동으로 따라감. 새 메뉴·새 열처럼 **목록 전체를 저장하는 설정**에 새 항목이 생기면
  그 항목에 `"id"` 와 `"newItems": [{ "key": 설정 키, "path": 목록 위치(없으면 생략), "value": 새 항목, "label": 이름 }]` 을 적는다
  → 운영자가 '반영 대기'에서 승인하면 템플릿 새 초안에 새 항목만 추가됨. **④ 기존 고객사 설정은 자동으로 바꾸지 않는다**(고객이 직접 켬).
- 이 이력은 운영자 화면 › 업종 템플릿 › 기본(직접 입력) 아래 "앱 기본값 변경 이력"에 보인다.
- 배포 전 `.jsx` → `.js` 변환, html 스크립트 주소에 `?v=` 버전 갱신.
