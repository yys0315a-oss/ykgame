# 용쿠게임 홈페이지 리뉴얼

2026-12-12 / 사용자 최종 디자인 승인 완료. 승인된 소스를 기존 GitHub Pages 주소로 배포합니다.

## 결과 및 변경 파일

- `index.html`: 남색·노란색 브랜드, 슬로건, 실제 게임 배너·캐릭터, 게임별 소개, Google Play 다운로드, 개인정보처리방침, 차기작 티저, 하단 생활 앱과 스튜디오 소개.
- `style.css`: 모바일 우선 반응형, 바다·파스텔 테마, 그라데이션, 스크롤 등장 효과, 키보드 포커스와 동작 줄이기 설정 지원. 한글은 기기의 Apple SD Gothic Neo·맑은 고딕 등 시스템 글꼴을 사용해 외부 폰트 요청을 없앴습니다.
- `app.js`: 터치·스크롤과 이전/다음 버튼을 제공하는 화면 슬라이드, IntersectionObserver 등장 효과. JavaScript가 없어도 본문과 다운로드 링크가 표시됩니다.
- `assets/`: 실제 프로젝트의 공식 홍보 배너·아이콘, 실제 게임 캡처에서 만든 최적화 복사본 10개. 전체 1,032,869 bytes. 첫 배너 우선 로딩, 나머지 지연 로딩.
- `build-page.cjs`: 정적 HTML 생성 도구. 수정 시 `node build-page.cjs` 실행. 서버 빌드나 유료 서비스가 필요하지 않습니다.
- `preview.cjs`: 로컬 검토용 서버. 배포 시 실행할 필요가 없습니다.
- `gyodaering.html`, `gireum-1.html`: 원본과 바이트 단위로 동일하게 보존.

홈페이지 주소와 GitHub Pages 구조는 유지합니다. 별도 호스팅·계정·유료 서비스·프레임워크 의존성을 추가하지 않았습니다. 기존 Instagram·Google Play 개발자 링크는 실제 주소가 없는 `#` 자리표시자여서 새 화면에는 노출하지 않았습니다. 문의 이메일은 보존했습니다.

## 게임 및 이미지 확인

Google Play의 `com.yongsik.seafishinggame`, `com.yongsik.sonagipet` 공개 페이지에서 설치 안내와 정상 HTTP 응답을 확인했습니다. 소나기펫은 기존 COMING SOON 대신 다운로드 버튼을 제공합니다. 지역·계정별 설치 가능 여부와 실제 다운로드 완료까지는 검증하지 않았습니다.

바다낚시냥 공식 자료: `C:/Users/yys03/seafishingGame/Docs/GooglePlay/`. 실제 화면은 `Evidence/SurfCameraWide01/`, `Evidence/ShoreFloatBite03-adjust01/`, `Evidence/BoatSession18/`에서 복사했습니다. 소나기펫은 `C:/Users/yys03/AndroidStudioProjects/SonagiPet/reports/play-launch-20261116/store-assets/`와 기존 미니게임 검증 캡처를 사용했습니다. 홈페이지 밖의 `../asset-sources.json`에 원본 경로, SHA-256, 출력 크기를 기록했습니다. 이미지의 크기와 압축만 변경했으며 게임 화면을 합성하거나 새로 제작하지 않았습니다. 최종 검사에서 모든 원본 해시가 동일했습니다.

별도 독립 로고 파일은 사용하지 않았으며 실제 공식 배너 안의 게임명을 활용했습니다. 차기작의 확정 로고·캐릭터·게임 캡처는 확보하지 않았습니다. 티저는 CSS로 산과 들판을 표현하고 실제 게임 화면이 아님을 명시했습니다. 미확정 게임명과 출시일은 기재하지 않았습니다. 캡처는 저장된 개발 빌드 자료이므로 최신 배포 빌드와 UI 일치 여부는 최종 승인 시 확인이 필요합니다.

## 모바일 세로 화면 검수

브라우저 320×740, 390×844 검수. 페이지 전체 가로 넘침 없음. 한글 문구·버튼·카드 표시와 실제 화면 슬라이드 동작을 확인했습니다. 슬라이드 영역만 의도적으로 가로 스크롤됩니다. 배너 글자가 잘리지 않도록 원본 비율을 유지했습니다.

## 인스타그램 인앱 브라우저 호환성

일반 HTTPS 링크와 정적 HTML/CSS/JavaScript를 사용합니다. 팝업·새 창·스토어 강제 실행 URI·로그인·쿠키·자동 재생에 의존하지 않습니다. 다운로드는 같은 창에서 Google Play 웹 주소로 이동합니다. 호환성 중심 구현 검토는 완료했으나 실제 Android/iOS Instagram 앱에서의 실행은 미검증입니다. 데스크톱 반응형 검수는 인앱 브라우저 실기기 검증을 대체하지 않습니다.

## PC 화면 검수

768×1024, 1440×1000 검수. 가로 넘침 없음. 게임 소개·실제 캡처·차기작·생활 앱 구성을 시각적으로 확인했습니다. 브라우저 콘솔 경고·오류 없음. 이미지 깨짐 0개, 내부 섹션 링크 누락 0개.

## 다운로드 및 링크 검수

게임 2개 및 생활 앱 2개의 Google Play 주소가 HTTP 200 응답. 두 게임의 기존 공개 개인정보처리방침도 HTTP 200 응답. 각 스토어에 등록된 기존 정책 주소를 연결했으며 정책 내용 자체는 수정하지 않았습니다.

- 바다낚시냥: https://play.google.com/store/apps/details?id=com.yongsik.seafishinggame
- 소나기펫: https://play.google.com/store/apps/details?id=com.yongsik.sonagipet
- 교대링: https://play.google.com/store/apps/details?id=com.yongsik.gyodaering
- 기름앵GGO: https://play.google.com/store/apps/details?id=com.yongsik.gireumangggo
- 바다낚시냥 정책: https://yys0315a-oss.github.io/seafishingnyang-policy/privacy.html
- 소나기펫 정책: https://yys0315a-oss.github.io/sonagipet-policy/privacy.html

문의는 `mailto:yys0315a@naver.com`이며 실제 메일 발송은 하지 않았습니다.

## 로딩 성능 확인

로컬 페이지와 연결된 CSS·JS·이미지·생활 앱 페이지 15개 모두 HTTP 200. HTML 약 9.3KB, CSS 약 10KB, JS 약 1.1KB, 전체 이미지 약 1.03MB. 로컬 HTTP 응답은 검사 시 3~36ms였지만 인터넷 체감 속도로 해석할 수 없습니다. 정식 Lighthouse, Core Web Vitals, 느린 모바일 통신망·저사양 기기 성능은 미측정입니다. 상세 결과는 `../verification.json`에 있습니다.

## 로컬 실행

이 폴더에서 `node preview.cjs` 실행 후 http://127.0.0.1:4173/ 접속. 현재 검토용 서버가 실행되어 있습니다. 서버 종료는 해당 Node 프로세스를 종료하면 됩니다. 소스 변경 뒤 브라우저를 새로고침하세요. 로컬 서버 주소는 이 PC에서만 접근할 수 있습니다.

## 보존 및 복구 방법

원본 기준 커밋: `23787d3b2652c1fb3592e037e965f813ab1f9319`.

작업 전 저장소 전체를 상위 `baseline-20261212/`에 복사했고 전체 Git 이력을 `../ykgame-baseline-20261212.bundle`에 저장했습니다. `git bundle verify`로 전체 이력의 유효성을 확인했습니다. 작업 브랜치는 `codex/homepage-renewal`입니다. 로컬 커밋·Push·배포는 실행하지 않았습니다.

현재 변경을 유지하면서 원본을 확인하려면 상위 폴더에서 `git clone ykgame-baseline-20261212.bundle ykgame-restored`를 실행하세요. 새 `ykgame-restored/` 폴더에 원본이 복구됩니다. 기존 작업 폴더를 덮어쓰지 않는 방법입니다. 또는 `baseline-20261212/`의 파일을 별도 폴더에 복사해 확인할 수 있습니다.

## 실기기 미검증 항목

실제 인스타그램 인앱 브라우저, iPhone Safari, 실기기 터치·폰트 확대, 저속 네트워크 성능, 저장된 게임 캡처와 최신 공개 빌드의 일치 여부. 디자인은 최종 승인되었으며 Commit·Push·운영 배포도 승인받았습니다.

## 2026-12-12 추가 수정

사용자 요청에 따라 홈페이지에서 기름앵GGO 소개·아이콘·설명·다운로드 링크를 제거했습니다. 생활 앱은 교대링만 유지하고 한 열 전체 너비로 재정리했습니다. 기름앵GGO의 기존 gireum-1.html, 실제 앱·소스·개인정보처리방침은 삭제하거나 수정하지 않았습니다. 위 최초 검수 기록의 기름앵GGO 주소는 보존 이력이며 현재 홈페이지에는 노출되지 않습니다. GitHub Push·운영 배포는 하지 않았습니다.

## 최종 승인 및 배포

사용자가 기름앵GGO 제거 상태의 최종 디자인과 GitHub Commit·Push·Pages 운영 배포를 승인했습니다. 홈페이지에는 바다낚시냥·소나기펫과 생활 앱 교대링만 노출합니다. 기존 gireum-1.html은 보존하며 별도 앱·소스·정책을 수정하지 않습니다. 운영 주소는 https://yys0315a-oss.github.io/ykgame/ 입니다.
