# 강준권의 작업 노트

코디세이 본과정 **1-1 나를 소개하는 웹페이지 처음부터 만들기** 결과물입니다.
제출자: 강준권. 작성·실행 지원: 루미짱(Codex).

## 목적과 내용

현장과 생활의 문제를 AI와 소프트웨어로 해결하는 학습자의 소개 페이지입니다. 현장노트·자재 관리·근무 정산 프로젝트의 목적을 소개합니다. 실제 고객 자료는 사용하지 않았으며 카드 이미지는 HTML/CSS로 그린 **개념 그림**입니다. 실제 배포 화면이나 검증 완료 증거로 표현하지 않습니다. 사용자의 경력 기간·숙련도 수치·개인 전화번호를 임의로 만들지 않았습니다.

## 실행

```sh
python3 -m http.server 18111 --bind 127.0.0.1
```

이 프로젝트 폴더에서 실행합니다. `python3`는 Python 실행기, `-m http.server`는 기본 웹서버 모듈 실행, `18111`은 접속 포트, `--bind 127.0.0.1`은 같은 컴퓨터에서만 접속을 허용한다는 뜻입니다. Windows에서는 설치된 실행기 이름에 따라 `python`을 사용합니다. 브라우저에서 `http://127.0.0.1:18111`을 엽니다. 터미널의 `Serving HTTP`는 서버가 요청을 기다리는 상태이고 `GET / ... 200`은 정상 응답입니다. 종료는 해당 터미널에서 Ctrl+C입니다. ES 모듈과 fetch 때문에 파일 더블클릭 대신 웹서버로 실행합니다.

```sh
node --test tests/*.test.js
```

`node`는 JavaScript 실행기, `--test`는 내장 테스트 실행 옵션이며 마지막 부분은 검사할 파일입니다. `pass`는 통과, `fail`은 실패 수입니다. 실제 결과는 evidence에서 확인합니다.

## 파일과 동작

| 파일 | 역할 |
|---|---|
| index.html | semantic header/nav/main/section/article/footer, 소개·학습·프로젝트·연락 양식 |
| css/style.css | mobile-first 배치, 768/1024px 분기, Flex 메뉴·Grid 카드, CSS 변수와 테마 |
| js/app.js | DOM 이벤트·상태·화면 변경, GitHub API, IntersectionObserver |
| js/helpers.js | 입력 검증·안전한 외부 링크·API 오류 안내 |
| images/mark.svg | 직접 작성한 파비콘 |
| tests/helpers.test.js | 잘못된 입력·링크·API 오류의 자동 검사 |

HTML/CSS/JavaScript만 사용합니다. React/Vue/jQuery 및 CSS 프레임워크를 사용하지 않습니다. 외부 CSS, 모듈 스크립트와 defer를 사용하며 인라인 onclick/style은 없습니다.

### 이벤트 → 상태 → 화면 변경

1. 메뉴 클릭 → open 상태 변경 → 모바일 메뉴와 aria-expanded 변경. Escape/메뉴 링크 선택 시 닫힙니다.
2. 테마 클릭 → light/dark 변경 → CSS 변수·버튼 설명·localStorage 적용. 저장 불가 시 현재 탭에서는 작동합니다. 최초에는 OS 테마를 따릅니다.
3. 스크롤 → 60px 초과/300px 초과 판정 → 헤더 구분선·맨 위 버튼 표시.
4. 입력/제출 → 검증 오류 목록 → 필드별 안내·첫 오류에 초점·성공 안내. **실제 메일 발송과 저장은 하지 않습니다.**
5. API 요청 → loading/success/error/empty → 상태 문구·카드·재시도 버튼 변경.

GitHub 공개 저장소만 익명 API로 요청하며 키는 사용하지 않습니다. 계정 설정은 app.js의 username입니다. 이름·설명은 textContent로 넣어 외부 HTML 실행을 막고, 링크는 HTTPS github.com만 허용합니다. 403/429 요청 한도, 404, 네트워크 실패, 10초 타임아웃을 안내합니다. 재시도 버튼은 요청 중 비활성화됩니다.

IntersectionObserver threshold는 0.2입니다. 애니메이션 줄이기 설정에서는 부드러운 이동과 등장 효과를 끕니다. 기본 콘텐츠는 JS가 없어도 읽을 수 있습니다.

## GitHub Pages와 화면 증거

배포 전 로컬 화면·모바일·어두운 테마를 검증합니다. 공개 배포는 별도 승인 후 저장소의 Settings → Pages에서 브랜치와 경로를 지정하고, 실제 URL 접속을 확인해 아래에 기록합니다.

- GitHub 저장소: [1-1 코디세이 미션](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1)
- 배포 URL: [공개 자기소개 페이지](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/)
- 화면 및 실행 검증: evidence에 실제 확인한 내용만 기록합니다.
- 배포 확인: 2026-12-11 GitHub Pages 빌드 성공 및 실제 공개 주소에서 로딩 확인. [제출용 공개 화면](evidence/github-pages-desktop.png)

## 이해를 확인할 질문

- HTML·CSS·JavaScript는 각각 무엇을 담당하나요?
- 메뉴 버튼을 누르면 어떤 상태와 화면이 바뀌나요?
- localStorage는 언제 읽고 쓰나요?
- API 요청 실패와 데이터 없음은 어떻게 다른가요?
- 입력 양식이 성공해도 이메일이 전송되지 않는 이유는 무엇인가요?

## 모바일 우선 배치와 화면 상태

- 실제 뷰포트 설정은 index.html의 <meta name="viewport" content="width=device-width,initial-scale=1">입니다. 작은 화면에서 읽는 순서, 가로 넘침, 손가락 조작을 먼저 해결한 뒤 768px에서 본문을 2열로, 1024px에서 메뉴를 가로로 배치했습니다. 넓은 화면의 규칙은 기본 규칙 위에 추가됩니다.
- .nav-wrap, nav, .hero-buttons는 한 축의 링크·버튼을 정렬하고 줄바꿈하기 위해 Flex를 사용합니다. .hero, .project-grid, .repo-list는 행과 열을 함께 정하고 카드가 일정 폭에 맞춰 재배치되므로 Grid를 사용합니다. :root의 --font-family와 --font-size-base는 본문 및 상속하는 입력 요소에 적용됩니다.
- js/app.js의 state가 테마, 모바일 메뉴 열림과 저장소 목록의 phase·카드·메시지·요청 번호를 보관합니다. 버튼 클릭 → applyTheme 또는 setMenu → data-theme·aria-expanded·클래스 갱신. 초기 진입·재시도 → loading → 응답 판정 → success/empty/error → renderRepos가 문구·카드·버튼을 함께 갱신. 요청 번호가 다른 오래된 결과는 건너뜁니다.
- 내부 앵커는 문서에 click 리스너 한 개를 등록하고 closest로 클릭된 링크를 찾는 이벤트 위임을 사용합니다. 링크가 늘어나도 개별 리스너를 다시 등록할 필요가 없습니다. createRepoCard는 사용자에게 보이는 카드 생성만 맡아 API 로직에서 분리했고, validateContact·repoAddress·apiError는 DOM 없이 시험할 수 있도록 helpers.js에 뒀습니다.
- 메뉴는 비모달 탐색 영역이라 Tab을 가두지 않습니다. Escape로 닫고 보이는 메뉴 버튼에 포커스를 돌려줍니다. 내부 링크로 이동하면 제목에 포커스를 두고, 폼 제출에 실패하면 첫 오류 필드에 둡니다. 버튼 이름, aria-pressed·aria-expanded·aria-invalid, 상태 알림, focus-visible 링, 동작 줄이기 설정을 확인합니다.
- 저장 공간이 차단되면 현재 탭의 테마는 계속 사용할 수 있고, 다음 방문에는 저장되지 않는다는 안내를 표시합니다.

| GitHub 연결 상황 | 화면과 다음 행동 |
| --- | --- |
| 네트워크 차단 | 연결 확인 후 새로 불러오기 |
| 10초 초과 | 요청을 취소하고 새로 불러오기 안내 |
| 403/429 | 사용 한도 관련 안내 후 시간이 지난 뒤 수동 재시도 |
| 유효한 빈 목록 | 표시할 공개 저장소가 없다는 안내 |

자동 재시도를 생략해 사용 한도를 더 소모하지 않으며, 사용자가 요청 중 재시도 버튼을 연속 누르는 것을 막습니다.
