# 뷰포인트랩 공식 홈페이지 · 분양 스마트 명함

분양 대행사·본부를 위한 현장 홍보 홈페이지와 스마트 명함을 GitHub Pages로 서비스합니다.

| 화면 | 주소 |
| --- | --- |
| 공식 홈페이지 | https://viewpointlab.github.io/ |
| 분양 스마트 명함 | https://viewpointlab.github.io/card/ |
| 직원 전용 명함 링크 | https://viewpointlab.github.io/card/?site=현장명&name=이름&title=직함&phone=연락처&loc=위치 |

- 접수 폼은 Google Apps Script 웹앱(`doPost`)으로 보내져 구글 시트 `스마트명함_예약` · `홈페이지_상담`에 저장되고, 담당자에게 알림 메일이 발송됩니다.
- 원본(Apps Script 판) 소스는 `work/gas-viewpointlab/`에 있고, 이 저장소의 파일은 `work/gh-pages-viewpointlab/build.py`로 생성합니다.
