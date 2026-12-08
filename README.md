# 뷰포인트랩 웹사이트 (Viewpoint Lab)

분양 현장과 공인중개사무소를 위한 **현장 홍보 홈페이지 · 24시간 AI 문의 응대 · 스마트 명함**을 소개하는 정적 웹사이트입니다. GitHub Pages로 배포되며, 별도 서버 없이 HTML 파일만으로 동작합니다.

- 배포 주소: https://viewpointlab.github.io/
- 배포 방식: `main` 브랜치 루트 → GitHub Pages 자동 빌드

## 페이지

| 경로 | 화면 | 비고 |
| --- | --- | --- |
| `/` | 공식 홈페이지 | 서비스 소개, 도입 상담 접수 폼 |
| `/demo/` | AI 응대 데모 | 실제 동작을 체험하는 시연 화면 |
| `/card/` | 분양 스마트 명함 | 고객용 방문 예약 폼, 직원별 명함 링크 |
| `/saju/` | 2027 정미년 맞춤 사주 리포트 | 1:1 맞춤 PDF 신청 폼 |
| `/ebook/` | AI 일본 쇼츠 전자책 키트 | 33쪽 PDF 신청 폼 |

- `/card/` 는 `?site=·name=·title=·phone=·loc=` 파라미터로 직원별 명함을 만들 수 있습니다. 같은 내용이 파라미터별로 중복 색인되지 않도록 `noindex, nofollow` 를 두었습니다.
- `/saju/`, `/ebook/` 하단에는 메인 홈페이지로 돌아가는 링크가 있습니다.

## 파일 구조

```
index.html            공식 홈페이지
demo/index.html       AI 응대 데모
card/index.html       스마트 명함
saju/index.html       사주 리포트 (커버·미리보기·OG 이미지 포함)
ebook/index.html      전자책 키트 (커버·미리보기·OG 이미지 포함)
og-home.png           홈페이지 링크 미리보기 이미지 (1200×630)
og-card.png           명함 링크 미리보기 이미지
og-demo.png           데모 링크 미리보기 이미지
robots.txt            검색 로봇 정책 (전체 허용 + AI 크롤러 허용 + sitemap 안내)
sitemap.xml           색인용 URL 목록 (공개 4개 페이지, noindex 인 /card/ 제외)
llms.txt              AI 검색·답변 엔진용 사이트 요약 (서비스 3축·가격·공식 채널)
```

## 동작 방식

- **접수(상담·예약·신청)**: Google Apps Script 웹앱에 `fetch(..., {mode:'no-cors'})` 로 POST하고, 스크립트가 Google 스프레드시트에 행을 저장합니다. CORS 헤더가 없어 응답 본문은 읽지 않으며, 화면의 접수 번호는 참고용으로 화면에서 생성합니다.
- **링크 미리보기**: 카카오톡·문자 공유를 위해 모든 페이지에 OG / Twitter 카드 태그를 넣었습니다. 이미지를 바꾸면 카카오 디벨로퍼스의 OG 캐시 삭제가 필요합니다.
- **검색 노출**: `robots.txt` 는 전체 허용에 더해 GPTBot·OAI-SearchBot·ChatGPT-User·PerplexityBot·ClaudeBot·Google-Extended 를 명시 허용하고, `sitemap.xml` 에 공개 4개 페이지(`/`, `/demo/`, `/saju/`, `/ebook/`)를 등록했습니다(noindex 인 `/card/` 제외).
- **AI 검색 최적화(GEO)**: 홈페이지 `<head>` 에 Organization·WebSite·Service·Product·FAQPage JSON-LD 를 넣고, 본문 하단에 같은 문장의 FAQ 5문항을 두었습니다. `llms.txt` 에 서비스·가격·공식 채널을 요약해 두었습니다.

## 수정할 때

1. 해당 폴더의 `index.html` 을 고칩니다.
2. `main` 브랜치에 커밋하면 GitHub Pages가 자동으로 다시 빌드합니다(보통 1~2분).
3. 새 파일은 CDN 캐시(`max-age=600`)가 남으므로 확인할 때는 `?v=숫자` 를 붙이면 즉시 최신 파일을 받습니다.
