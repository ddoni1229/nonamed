# 하나프로젝트 — 작업 규칙

## 화면 구성
- **매입관리** (`maeip.jsx` / `매입관리.html`) — 기준(마스터) 화면. 새 기능은 보통 여기서 먼저 구현.
- **매출관리** (`매출관리.jsx`) — **maeip.jsx에서 자동 생성**(용어 치환: 매입처→거래처, 매입→매출, purchase→sales, 지급/출금→수금/입금, P-→S-; 매입가·매입단가는 원가 의미로 유지). 매입관리를 고친 뒤 같은 치환으로 재생성하면 동기화됨. 이전 버전: `_backup/매출관리.old.jsx`.
- **품목** (`품목리스트.jsx` + `재고관리.jsx` embedded) — 탭: 품목/현황/변동표/수불부/조정. 재고 탭은 `window.StockApp`(재고관리.jsx, `embedded` 모드)이 렌더. 재고관리.html은 삭제됨.
- **거래처** (`거래처등록.jsx` + `활동관리.jsx`/`활동입력.jsx` embedded) — 탭: 거래처/계좌/사원/활동. 계좌·사원 탭 = 거래처 화면을 모드만 바꿔 그대로 씀(거래처등록.jsx `PMODES`/`applyPMode`, 저장소 NM_LIST_KEY.계좌/사원, 설정 nonamed.account.*/nonamed.employee.*). 기본 항목: 계좌=계좌코드·계좌명·계정(acctType, 필수, 기본 보통예금), 사원=사원코드·사원명·부서 — 나머지는 문자·숫자·그룹·일자형 추가항목. 거래처·계좌·사원 코드는 공통(`nmSharedCodes`) — 입출금 계좌 칸(`nmBankAccounts()`)·매입/매출 담당자(`nmEmployees()`)가 여기서 읽음. 활동 탭은 `window.ActivityApp`(활동관리.jsx, `embedded` 모드)이 렌더. 활동관리.html 은 단독 확인용.
- **계정·회사** (`account.jsx`, 모든 앱 화면이 shell.jsx 다음에 로드) — 가입은 개인, 데이터는 회사 단위. `nonamed.companies.v1`(회사·초대코드·구성원·권한), 세션에 companyId/company/role. 상단 사용자 버튼 = `AccountMenu`(구성원 관리·회사 정보·로그아웃). 회사 미지정 세션은 첫 진입 시 `OnboardModal`(새 회사 만들기 / 초대코드로 합류). 권한: 관리자/일반/조회전용 + 메뉴별 입력/조회/숨김.
- **요금** (account.jsx `acBilling`/`PaymentModal`) — 회사 생성 시 7일 무료(trialEnd). 만료 후 결제수단 등록 전까지 전 화면 잠금(관리자=카드 등록 팝업, 그 외=관리자 요청 안내). 회사당 월 정액 `AC_PRICE`(임시 29,000원, VAT 별도). 실제 PG 정기결제는 배포 단계. 테스트: URL `?expire=1`. ★ 2026-12-22부터 결제 연동 전까지 **모든 회사 무료·제한 없음**: 서버 `nm_can_write` 에서 체험/결제 조건 뺌(supabase/step9_free.sql), 화면은 서버 모드에서 잠금 꺼짐(acBilling "beta"). 결제 켤 때 둘 다 되살림.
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

- **데이터 저장** — 각 화면 목록은 `usePersistedList(NM_LIST_KEY.x)`(colconfig.jsx)로 localStorage 에 저장. 품목·재고는 `NM_LIST_KEY.품목` 하나를 공유. 매입·매출의 PARTNER_MASTER/ITEM_MASTER 는 `syncMasters()`가 거래처·품목 저장소에서 채움(로그인 없이 볼 때 저장소가 비었으면만 샘플).

## ★ 코드 기준 연결 (모든 코드형 공통: 거래처·품목·계정과목·계좌)
- 모든 기록(매입·매출 전표, 입출금, 세금, 활동, 매핑)은 **코드로** 거래처·품목을 기억한다: `partnerCode`, 라인 `code`, 입출금 `jrpartnerCode`·`accountCode`.
- 전표의 거래처·품목 칸 = **코드를 불러온 것**. 불러올 때 마스터 이름이 들어가고, **이름은 전표에서 바꿀 수 있다**(그 전표에만 반영, 마스터가 바뀌어도 옛 전표 이름은 그대로). 연결·**집계·원장·잔액·재고·대시보드는 코드로 묶고**, 집계 화면 이름은 마스터 현재 이름(`nmPName`/`nmIName`).
- 공통 함수(colconfig.jsx): `nmPK(rec)`·`nmIK(line)`(키), `nmPartnerCode(name)`·`nmItemCode(name)`, `nmWithPCode`, `nmBackfillCodes()`(코드 없는 옛 기록을 이름으로 한 번 채움 — 화면 열 때·마스터 저장 직전), `nmCodeUsed(kind, code)`.
- 새 저장 경로를 만들면 반드시 코드를 함께 저장하고, 비교·묶음은 이름이 아니라 `nmPK`/`nmIK` 로 한다.
- 기록에 쓰인 코드는 마스터에서 바꿀 수 없다(거래처·품목 수정 창에서 막음). 삭제 확인도 코드 기준.

- 사업자번호는 중복 허용(같은 업체의 다른 출고지·지점). 중복 경고·중복 매칭 금지 — 엑셀 일괄 등록은 **코드로만** 기존 거래처·품목을 찾는다(이름·사업자번호·바코드로 찾지 않음, 코드 없으면 새로 등록).

- 날짜 칸은 `<NmDate value onChange />`(colconfig.jsx, 연/월/일 + 달력), 시간 칸은 `<NmTime>`(HH:MM 24시간). `<input type="date|time">` 직접 쓰지 않음(브라우저 언어에 따라 순서가 바뀜). 공통 파일에서 `...rest` 구조분해 금지(빌드 시 전역 `_excluded` 충돌).

- 목록 검색창은 `nmSearchRow(row, cc.visibleCols, query, valOf)` — 화면 [조회]에 보이는 칸 값으로 찾는다. 안내 글자는 `nmSearchHint(cc.visibleCols)`.

- **현재고 = 매입(완료) − 매출(완료) ± 재고 조정** (품목 코드 기준, `nmStockMap()`). 품목에 저장된 `stock` 숫자는 쓰지 않는다(샘플 화면 제외). 기초재고 칸 없음 — 처음 재고는 재고 조정으로 넣는다. **재고 조정 = 그 일자 기준 실제 수량 입력**: 조정 전표 {id, date, mgr, lines:[{code, qty, memo}]} → `nmResolveAdj()` 가 그날 재고가 그 수량이 되도록 증감을 매번 다시 계산(같은 날은 매입·매출 다음). [재고불러오기] = `nmStockAt(code, date)`. '주문' 상태 전표는 재고에 안 들어감. 반품(− 수량)은 부호 그대로: 매출 −2 → 출고 −2(잔량 +2), 매입 −2 → 입고 −2.
- 단위 연결: 품목 화면 [단위 연결] 팝업(`UnitLinkModal`), 저장소 `nonamed.item.links.v1` = [{id, baseCode, kids:[{code, kq(연결수량), bq(기준수량)}], mode:"환산"|"개별"}]. 환산이면 `nmApplyLinks` 가 연결품목 재고를 기준품목으로 합치고(현황·변동표·수불부 모두 기준품목 한 줄, 연결품목 입출고는 기준 수량으로 바꿔 넣음), 연결품목 재고 = 합친 재고 ÷ (bq/kq), 소수(9.5)로 표시. 품목명·단위는 합치지 않고 각각 칸으로.
- 재고관리.jsx 는 IIFE 로 감싸 둠(품목리스트.js 와 같은 이름 상수 충돌 방지). 한 html 에 같이 로드되는 화면 파일은 전역 이름이 겹치지 않게 주의.

- 부가세(라인) = `nmLineVat(l)`(account.jsx): 직접 입력값 우선, 없으면 공급가액×`nmVatRate(tax)`(과세 10%·면세 0) → 회사 `vatRound`(절사 기본·반올림·올림). 새 계산 경로는 반드시 이 함수 사용.
- 매출·매입·입출금 엑셀 일괄 등록 = importx `ImportWizard` + 각 화면 `importAdapter`(toRecords로 전표 묶음: 매출·매입 일자+거래처코드+전표묶음, 입출금 전표묶음 없으면 줄마다). 코드로만 찾음.
- 매크로(매출·매입 입력 [⚡ 매크로]): colconfig.jsx `NmMacroModal`/`nmMacroApply`, 저장 `nonamed.macros.v1`(회사 설정). 조건 conds = 모두 맞을 때(거래처 코드·요일·매월 며칠/말일·날짜·담당자·상태·상단 항목·거래처의 항목, 없으면 아무 거래처; 옛 cond 도 읽음), 할 일 = 품목 넣기(코드·수량·단가) / 칸 채우기(담당자·상단 항목 ← 거래처 항목·직접 값·오늘). 자동 매크로는 새 전표에서 거래처가 정해질 때 한 번, 같은 매크로 품목은 한 입력창에서 한 번만, 조건이 새로 맞으면 이미 들어 있는 값(사람이 넣은 값 포함)도 바꿈, [되돌리기]. 여러 개가 맞으면 목록 순서대로(끌어서 순서 변경, 같은 칸은 위쪽 값), 같은 품목은 dup "merge"(기본 수량 합치기)|"new", stop=단독(실행되면 다른 매크로 안 함), 저장 때 겹침 알림(`nmMacroOverlap`). 말로 만들기 = 서버 `nm-macro-ai`(이름만 뽑음) → 화면 해석기 `nmMacroParseLocal` 이 코드 찾기(서버 없으면 화면 해석기만). 문장에 코드가 있으면 코드가 기준(거래처·품목 모두, 숫자 코드는 4자리 이상·0으로 시작·뒤에 이름이 오거나 "코드" 뒤일 때만), 코드 없이 같은 이름이 여럿이면 빨간 칸으로 직접 고르게 함.
- 매크로 v2(칸 규칙): 실행 시점 `trigger` = init(새 입력창 열 때·초기값) | auto(조건 칸·품목이 바뀔 때) | save(저장할 때, 사람이 고친 값도 규칙대로 → 필수 확인) | manual. 할 일 `set` = { target: date|mgr|status|hdr:키|line:키(품목 있는 줄마다, 조건 item·line:키로 줄 고름), how: default(원래 계산값)·keep(기존값 유지, 아래 매크로 못 바꿈)·text(담당자=사원 목록에서)·info(거래처/품목/담당 사원 정보·오늘)·calc({라벨} 사칙연산)·last(마지막으로 작성한 전표, 줄은 같은 품목 줄)·attr(round 끝전·자릿수 / prop 필수·잠금·숨김(조건 맞는 동안 화면에) / value 속성값) }. 옛 fill 은 set 으로 읽음. 엔진 `nmMacroApply`·`nmMacroProps`·`nmMacroMatchAny`, 입력창 `mcBeforeSave`. 조건 추가 = 입력화면 항목 먼저(`nmMacroCondBases`) → 그 항목 자체/테이블 정보(`nmMacroCondSubs`: pf: 거래처·ef: 사원(담당자)·itf: 품목, 기본 + 화면에서 추가한 문자형·숫자형·그룹형·일자형 `nmMasterFields`). 거래처·품목 조건은 여러 개(codes) 가능, 🔍 = 입력창과 같은 PickerOverlay(체크·적용)를 Picker/pickers prop 으로 받음.
- ★ AI 범위(2026-12-31): 서버 함수 nm-widget-ai(위젯 만들기·고치기)·nm-macro-ai(말로 매크로). 단계 ① 설정 만들기(위젯·매크로·화면 설정) → ② 입력 돕기(받은 문자·사진 → '확인필요' 전표 초안) → ③ 묻고 답하기(내 자료 조회). 지금은 ①만.
  - 원칙: 저장은 사람이(AI 는 초안·설계도만, 확인 후 저장) / 돈·세금 확정 안 함(금액·부가세 계산은 화면 함수) / 거래처·품목 새로 등록은 사람 확인 / 코드는 화면 규칙으로 찾음(AI 는 이름만 뽑음) / 로그인한 사람 권한 안에서만 / AI 에 보내는 자료는 최소(칸 이름·요청 문장, 거래 자료·목록 안 보냄) / AI 안 되면 화면 해석기 → 그래도 안 되면 사람이 직접.
  - 키 순서: 내 키 → 회사 키(관리자만 연결) → nonamed 기본(ANTHROPIC_API_KEY, 회사·종류별 하루 30번). 키는 Vault(supabase/step13_ai_keys.sql, `nm_ai_key_set/clear/status`, 서버만 `nm_ai_key_pick`), 화면은 끝 4자리만. 연결한 키가 안 되면 기본 AI 로 한 번 더(한도 적용). 화면: 회사 정보 › AI 연결(account.jsx `AcAiKeys`), 사용자 메뉴 › AI 연결.
- 미수금(매출)·미지급(매입) 현황은 보기 전용 — 수금·지급 입력·잔액 조정 버튼 없음(수금·지급은 입출금에서).

## 휴대폰 화면 규칙 (760px 이하)
- 목록·대시보드는 PC와 같은 모양(표는 옆으로 밀어 보기, 위젯은 PC 크기·위치 그대로). 카드형 변환 없음(2026-12-23 사용자 요청으로 뺌).
- 목록 표(휴대폰): PC 칸 설정 그대로, `.t-scroll` zoom .8·줄 여백·칸 간격 축소, 열 너비는 shell.jsx `nm-fitcols`(내용 max-content 측정 → PC 너비 이하로 `grid-template-columns !important`, 저장 안 함). 위쪽은 세 줄(탭·신규·아이콘 / 기간·검색·조건 / 상태).
- 휴대폰 전용 모양은 전표 입력창만: 매출·매입 `MobileEntry`(새 전표 = 거래처→품목→확인, 수정·확인필요 = PC 입력창과 같은 배치 한 화면), 입출금 입력 줄 카드형.
- 상단·하단 메뉴바, 팝업 바텀시트 등 화면 틀은 휴대폰용 유지.

## 미완료 / 다음 작업
- 전표 번호(2026-12-29~) = 메뉴 글자-거래일자-그날 순번 (a-20260101-1). 글자: 매출 a·매입 b·입출금 c·세금 d·재고 조정 e·활동 f (colconfig `NM_VNO`). 새 번호는 `nmVnoTake(kind, date, n, list)`/`nmVnoFill(kind, recs, list)` — 서버 모드면 `nm_vno_take` RPC(supabase/step12_vno.sql, 회사·글자·날짜별 번호표, p_min=기기 최대 순번), 안 되면 기기 목록 최대+1. 옛 번호(S-26-001 등)는 그대로. 새 저장 경로는 반드시 이 함수로 번호를 받음.
- 앱 문자·카톡 → 받은 주문함(2026-12-23): android/(GitHub Actions 가 APK 빌드 → 릴리스 android-latest). 앱 NmNotiService 가 알림을 읽어 nm_inbox 에 넣고, 매출 화면이 1분마다 nm_inbox_take 로 가져가 '확인필요' 전표로. 보내기 = 기기 출입증(nm_devices, step10_devices.sql, rpc nm_inbox_push — 앱이 꺼져 있어도) 우선, 없으면 웹이 넘긴 로그인 토큰. 웹↔앱 다리 = nm-auth.js appBridge/appDevice ↔ window.NmApp.
- 업무 자료 서버 저장(2026-12-21): nm-auth.js `dataPull`/`dataFlush`, nm_records(company_id, kind, id, data, pos, deleted). 키 목록 = nm-auth.js `DATA_KIND`. 새 자료 키를 만들면 여기에 추가.
- 그룹1·2 (코드)/(값) 분리 검증 (품목·거래처).
- 샘플 자료(2026-12-29~): 실제 회사 로그인(`nmRealCo()` = 세션 companyId 있고 "tpl" 아님)이면 샘플을 쓰지 않음 — `usePersistedList` 초기값 무시, 매출·매입 syncMasters 는 빈 저장소도 빈 목록, dashdata.js 는 그 회사 자료(이 기기 저장소)로 HANA 를 만듦(현재고 = 완료 매입−매출 + 조정). 샘플은 로그인 없이(캔버스·운영자 미리보기)만.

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

## 디자인 캔버스와 동기화
- ★ 화면 변경 요청은 **디자인 캔버스에만 먼저 반영**한다. 실제 사이트 배포(저장소 build·push)는 사용자가 디자인에서 확인하고 "배포"라고 할 때만.
- claude.ai 디자인 "하나프로젝트"(https://claude.ai/artifact/H1LfVMEodhdHqGD5TSTkgU)의 `project/` = 이 저장소의 `.jsx`·html 원본 (2026-12-10 동기화). 캔버스 html은 React/Babel CDN + `text/babel` 로 `.jsx`를 직접 읽음.
- 캔버스에서 고친 뒤 "배포" 요청 → 캔버스의 바뀐 `.jsx`·`.js` 를 읽어 저장소에 반영 → build.js 로 `.js` 변환 → changelog → stamp → push. 저장소에서 먼저 고친 경우엔 캔버스에도 같은 파일을 올려 맞춤(html은 `.js?v=` → `text/babel .jsx` 로 바꿔서).
