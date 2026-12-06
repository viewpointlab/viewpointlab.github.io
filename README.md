# 뷰포인트랩 GitHub Pages 배포 (2026-12-06)

카카오톡·문자로 링크를 보낼 때 `script.google.com` 대신 깔끔한 미리보기(OG 태그)가 뜨도록,
GAS 웹앱의 두 화면을 **정적 페이지로 복제해 GitHub Pages에 올린 것**.

## 살아 있는 주소

| 화면 | 주소 | 상태 |
| --- | --- | --- |
| 공식 홈페이지 | https://viewpointlab.github.io/ | 200 |
| 부동산 AI 응대 데모 | https://viewpointlab.github.io/demo/ | 200 |
| 분양 스마트 명함 (직원 기본) | https://viewpointlab.github.io/card/ | 200 |
| 직원 전용 명함 (고객 발송용) | `https://viewpointlab.github.io/card/?site=…&name=…&title=…&phone=…&loc=…` | 확인 |

- 리포지토리: https://github.com/viewpointlab/viewpointlab.github.io (Public, `main` / `/ (root)` 배포)
- `https://viewpointlab.github.io` 는 계정 페이지 저장소라 리포지토리를 만들면 Pages가 자동으로 켜진다.
- `/card` → `/card/` 로 301 리다이렉트(GitHub Pages 기본 동작).

## 이 폴더의 파일

| 파일 | 내용 |
| --- | --- |
| `build.py` | GAS 원본(`../gas-viewpointlab/Index.html`, `SmartCard.html`) + 미니앱 데모(`../../mini-apps/realestate-ai-demo/index.html`) → `site/` 정적 페이지 생성 |
| `make_og.py` | OG 이미지 1200×630 세 장(`og-home.png`, `og-card.png`, `og-demo.png`) 생성 |
| `site/index.html` | 배포된 홈페이지 (원본 + OG 태그 + fetch 접수 + `/demo/` 입구 3곳) |
| `site/demo/index.html` | 배포된 AI 응대 데모 (미니앱 + 홈 링크 + 도입 문의 CTA + OG 태그) |
| `site/card/index.html` | 배포된 스마트 명함 (원본 + OG 태그 + 주소 쿼리 파싱 + fetch 접수) |
| `site/og-home.png`, `site/og-card.png` | 링크 미리보기 이미지 |

다시 만들 때: `python3 build.py && python3 make_og.py` → 나온 파일을 리포지토리에 올린다.
(GAS 원본을 고치면 이 스크립트를 다시 돌려 정적 판도 같이 갱신할 것)

## 원본(GAS 판)과 다른 점 4가지

1. **OG / Twitter 카드 메타 태그** — `og:title`, `og:description`, `og:image`(1200×630), `og:url`, `og:site_name`, `og:locale`.
   - 홈: `뷰포인트랩 | 분양 현장 홍보 홈페이지 · 스마트 명함 제작` / `…고객 DB 자동 저장 솔루션 (010-9469-3234)`
   - 명함: `분양 스마트 명함 · 1분 방문 예약` / `현장 안내 및 모델하우스 방문 예약을 1분 만에 간편하게 신청하세요.`
2. **접수 경로** — `google.script.run` 은 GAS 안에서만 동작하므로,
   `fetch(GAS_URL, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify({type:'inquiry'|'booking', data})})`
   로 같은 `doPost(e)` 를 호출한다. GAS 웹앱은 CORS 헤더를 주지 않아 `no-cors` 가 필요하고,
   그래서 **응답 본문은 읽을 수 없다**(시트 저장·메일 발송은 정상 동작, 브라우저에서 확인만 못 함).
   - 그래서 접수 완료 화면의 `접수 번호`는 화면에서 만든 참고 번호다(시각·성함은 실제 값). 서버가 만든 번호가 필요하면 GAS에 JSONP용 `doGet` 분기를 추가하고 재배포해야 한다.
3. **전용 링크 파라미터** — GAS 판은 서버(`e.parameter`)에서 읽었지만, 정적 페이지는 `window.location.search` 에서 `site/name/title/phone/loc/msg` 를 읽는다. 규칙은 동일(`<`,`>` 제거, 공백 정리, 항목당 120자, 하나라도 있으면 고객용 화면 = 수정 버튼·직원 링크 숨김).
4. **직원용 '내 전용 명함 링크 만들기'** — 만드는 주소가 `https://viewpointlab.github.io/card/?site=…` 로 바뀐다(`?page=card` 없음).
   기존 GAS 링크(`script.google.com/...?page=card&site=…`)도 그대로 살아 있다.

## 확인한 것 (2026-12-06 실측)

1. `https://viewpointlab.github.io/` 200 · OG 태그 4종 정상 · 폰번호 010-9469-3234 표시 · `송영주`/블로그/유튜브 문구 없음.
2. 홈페이지 상담 폼 1건 제출 → 성공 화면(접수 시각 2026-12-06 19:05 표시) → 시트 `홈페이지_상담` 에
   `2026-12-06 19:05:28 | 깃허브상담테스트 | 010-3333-4444 | 테스트분양현장 | 홈페이지 제작 | …` 저장 확인 → **테스트 행 삭제**.
3. 스마트 명함 전용 링크(`아현자이더클래스 / 송영주 / 총괄본부장 / 010-9046-1149 / 서울시 서대문구 북아현동 100`)가
   `/card/?site=…` 에서 그대로 열리고, 수정 버튼·'직원이신가요' 링크가 없음(고객용 화면).
4. 그 화면에서 예약 1건 제출 → 시트 `스마트명함_예약` 에 `2026-12-06 19:04:20 | 아현자이더클래스 | 송영주 총괄본부장 | 깃허브테스트 | 010-1111-2222 | 상담 후 결정` 저장 확인 → **테스트 행 삭제**.
5. `?page=card` 없이 연 `/card/` 는 직원 모드: `내 현장·명함 수정` → 링크 만들기 →
   `https://viewpointlab.github.io/card/?site=테스트현장&name=김테스트&title=실장&phone=010-2222-3333&loc=서울 강남구 테스트로 1` 생성, 그 링크를 열면 고객용 화면으로 뜨는 것까지 확인(테스트 후 기본값으로 되돌림).
6. 완료 스크린샷: `downloads/viewpoint-lab/github-pages-home.png`, `downloads/viewpoint-lab/github-pages-card.png`

## 알아 둘 점

- 접수 `fetch` 는 GAS 콜드 스타트·리다이렉트 때문에 10~30초 걸릴 때가 있다(그동안 버튼은 `접수 중…`).
- 응답을 읽을 수 없어 **GAS가 죽어 있어도 성공 화면이 뜰 수 있다**. 중요하면 JSONP 분기 추가를 검토.
- OG 이미지는 카카오톡 캐시에 남는다. 이미지를 바꾸면 카카오 디벨로퍼스 `OG 캐시 삭제`로 갱신해야 바로 반영된다.
- 리포지토리에 올릴 때 웹 UI만 쓸 수 있었다(이 환경의 `gh`/`git` 은 GitHub 연결이 안 되어 있음).
  `card/index.html` 은 업로드 UI가 폴더를 만들지 못해 `card-index.html` 로 올린 뒤 편집 화면의 파일명 칸에서 `card/index.html` 로 바꿔 옮겼다.

## 영업용 3종 세트 — AI 응대 데모 연결 (2026-12-06 20:30)

`mini-apps/realestate-ai-demo/index.html`(미니앱)을 `build.py` 가 `site/demo/index.html` 로 변환해 배포했다.
홈페이지 → 데모, 데모 → 홈·상담·명함으로 서로 연결돼 **홈페이지 · 스마트 명함 · AI 응대 데모**가 한 줄기로 이어진다.

- 데모에 더한 것: 헤더 우측 `← 뷰포인트랩 홈`(모바일 430px 이하에서는 `← 홈` 으로 축약) · 하단 도입 문의 CTA
  (`도입 상담 신청하기` → `/#contact`, `전화 문의 010-9469-3234` → `tel:`, `스마트 명함 보기` → `/card/`) · OG/Twitter 태그와 `og-demo.png`.
- 데모에서 뺀 것: 미니앱 전용 `data-wide` 속성, `prompt:` 링킬 두 곳(→ “아래 도입 상담으로 문의해 주세요”). 본명·피클 문구 없음.
- 본문 기능(분양현장/공인중개사 듀얼 모드, 문의 카드, ① 니즈 ② 답장 초안 ③ 아침 브리핑, 복사·발송 예약·콜백 체크)은 원본 그대로.
- 홈페이지 입구 3곳: 상단 메뉴 `AI 응대 데모`, 히어로 `AI 응대 데모 직접 체험하기 →`, AI 응대 카드 `데모 체험 →`.
  기존 `#contact` 폼·`#bonus`·`/card/` 링크는 그대로이고 상담 접수(GAS `doPost` fetch)도 작동한다.

### 확인한 것 (2026-12-06 20:28 실측)

1. `/demo/` 200 · OG 4종(제목·설명·URL·`og-demo.png` 1200×630) · 모드 전환·탭 전환·카드 선택·초안 복사 동작.
2. `/demo/` 의 CTA 3개 링크 → `/#contact`(상담 폼 도착), `tel:010-9469-3234`, `/card/` 200.
3. `/` 200 · 상단 메뉴 `AI 응대 데모` → `/demo/` 이동 · 히어로 버튼·서비스 카드 `데모 체험 →` 노출.
4. 스크린샷: `downloads/viewpoint-lab/github-pages-demo.png`, `downloads/viewpoint-lab/github-pages-home-linked.png`

### 알아 둘 점 (데모 배포 때 겪은 것)

- 커밋 3개(삭제 → 업로드 → 이름 변경)가 연달아 들어가면 Pages 빌드가 **직렬로 줄을 서서** 1~2분 걸린다.
  그동안 옛 화면이 계속 보이므로 `/demo/` 이 404 이거나 예전 파일이면 Actions 의 마지막 런이 끝났는지부터 확인할 것.
- 폴더 안 파일은 업로드 UI로 바로 못 올린다. `demo-index.html` 로 올린 뒤 편집 화면 파일명 칸에 `demo/index.html` 을 넣으면 이동된다.
  같은 경로에 이미 파일이 있으면 이름 변경이 막히므로 **기존 파일을 먼저 지우고** 올린다.
- 새 파일은 CDN 캐시(`cache-control: max-age=600`)가 남는다. 확인할 때는 `?v=숫자` 를 붙이면 즉시 새 파일을 받는다.
