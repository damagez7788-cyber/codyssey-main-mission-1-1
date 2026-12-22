# 강준권의 작업 노트

코디세이 본과정 **1-1 나를 소개하는 웹페이지 처음부터 만들기** 결과물입니다.
제출자: 강준권.

## 과제 목표와 확인 위치

**화면을 읽는 순서와 배치** · 인용문은 코디세이의 과제 목표 원문입니다.

[공개 자기소개 페이지](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/)에서 확인할 수 있는 여섯 가지 과제 목표를 안내문 순서대로 정리했습니다. 각 항목의 안내에 따라 화면에서 기능을 확인한 뒤, 링크를 누르면 그 기능을 구현한 코드가 열립니다.

### 1. HTML 시맨틱 태그를 사용한 이유와 페이지 구조를 나눈 기준

> HTML에서 시맨틱 태그를 왜 사용하는지 또한 본인이 어떤 기준으로 구조를 설계했는지 설명할 수 있다.

**쉽게 이해하기**

웹페이지의 뼈대를 적는 언어가 HTML입니다. 신문에서 제목과 본문을 구분하듯, 화면을 꾸미기 전에도 태그 이름만 보고 길 찾기 영역과 주요 내용을 구별할 수 있게 했습니다.

**구현 원리**

HTML에서 **시맨틱 태그**는 페이지의 각 부분이 어떤 역할을 하는지 알려주는 태그입니다. 예를 들어 `<nav>`는 이동 메뉴, `<main>`은 핵심 본문을 뜻합니다. 이런 태그를 사용하면 코드를 읽는 사람이 페이지 구조를 이해하기 쉽고, 화면 읽기 프로그램을 사용하는 사람도 메뉴와 본문을 쉽게 찾을 수 있습니다.

저는 **화면에서 하는 역할과 내용의 주제**를 기준으로 자기소개 페이지를 구성했습니다. 페이지 상단은 `<header>`, 그 안의 이동 메뉴는 `<nav>`, 자기소개와 프로젝트가 들어가는 핵심 본문은 `<main>`으로 묶었습니다. 본문 안에서는 소개, 배우는 과정, 프로젝트, 연락하기를 **주제별 구역**으로 나누고 각 구역에 `<section>`을 사용했습니다.

프로젝트 구역 안의 현장노트·자재 관리·근무 정산 카드는 각각 `<article>`로 묶었습니다. **`<article>`은 따로 떼어 읽어도 내용을 이해할 수 있는 항목 하나**를 나타냅니다. 현장노트 카드에는 제목과 설명이 함께 있어 카드 하나만 봐도 어떤 프로젝트인지 알 수 있습니다. 그래서 프로젝트 전체 구역에는 `<section>`, 개별 프로젝트 카드에는 `<article>`을 사용했습니다.

**예시와 확인 방법**

[자기소개 페이지](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/) 상단에서 **프로젝트**를 누르면 세 개의 카드가 있는 구역으로 이동합니다. `index.html`에서 메뉴 링크의 `href="#projects"`와 도착할 구역의 `id="projects"`를 비교해 보세요. 그 구역 안에 프로젝트별로 `<article>`이 하나씩 있습니다.

**관련 소스코드**

- [상단·이동 메뉴·본문 · `index.html` 13~22줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/index.html#L13-L22)
- [프로젝트 구역과 개별 카드 · `index.html` 34~37줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/index.html#L34-L37)

### 2. Flexbox와 Grid의 차이와 사용 기준

> CSS에서 Flexbox와 Grid의 차이, 그리고 언제 각각을 선택해야 하는지 설명할 수 있다.

**쉽게 이해하기**

CSS는 화면의 배치를 정합니다. 메뉴는 옆으로 나란히 놓고, 여러 작업 카드는 윗줄과 아랫줄의 칸까지 맞춥니다. 정렬할 방향이 하나인지, 행과 열을 함께 맞춰야 하는지가 선택 기준입니다.

**구현 원리**

**Flexbox**는 여러 요소를 가로나 세로 **한 방향을 기준으로** 정렬할 때 사용합니다. 저는 상단의 로고, 메뉴, 버튼을 한 줄에 나란히 놓기 위해 `.nav-wrap`에 Flexbox를 사용했습니다.

**Grid**는 여러 요소를 **행과 열이 있는 칸**에 배치할 때 사용합니다. 저는 현장노트·자재 관리·근무 정산 카드를 일정한 간격으로 배치하기 위해 `.project-grid`에 Grid를 사용했습니다. 화면이 넓으면 카드가 여러 열에 놓이고, 화면을 좁히면 들어갈 수 있는 열 수에 맞춰 아래로 내려갑니다.

**예시와 확인 방법**

[프로젝트 구역](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/#projects)을 열고 브라우저 창을 천천히 좁혀 보세요. 상단의 로고와 버튼은 한 줄에 남고, 프로젝트 카드는 너비가 부족해지면 다음 줄로 내려갑니다. CSS에서 상단은 `.nav-wrap`의 `display:flex`, 카드 구역은 `.project-grid`의 `display:grid`로 구분할 수 있습니다.

**관련 소스코드**

- [상단과 카드 배치, 화면 너비별 메뉴 설정 · `css/style.css` 3~5줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/css/style.css#L3-L5)

### 3. 메뉴 버튼을 찾아 클릭 동작 연결하기

> querySelector로 DOM을 선택하고, addEventListener로 이벤트를 연결하는 흐름을 설명할 수 있다.

**쉽게 이해하기**

브라우저가 HTML을 읽어 만든 화면 요소들의 지도를 DOM이라고 합니다. 지도에서 메뉴 버튼을 찾는 일이 `querySelector`, 그 버튼에 ‘누르면 메뉴를 열거나 닫기’를 맡기는 일이 `addEventListener`입니다.

**구현 원리**

모바일 메뉴를 만들려면 **버튼을 먼저 찾고, 그 버튼을 눌렀을 때 할 일을 연결**합니다.

먼저 `querySelector('#menu')`로 HTML에서 `id="menu"`라는 이름표가 붙은 버튼을 찾습니다. 이 프로젝트에서는 `querySelector`를 짧게 쓰려고 `$`라는 함수를 만들어 `$('#menu')`로 같은 버튼을 찾았습니다. 이렇게 JavaScript가 버튼이나 메뉴를 찾고 바꿀 수 있는 페이지 구조를 **DOM**이라고 합니다.

그다음 `addEventListener`로 찾은 버튼에 **“클릭하면 `setMenu()`를 실행해”**라고 연결합니다. `setMenu()`는 현재 메뉴가 닫혀 있으면 열고, 열려 있으면 닫습니다.

**예시와 확인 방법**

[자기소개 페이지](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/)를 휴대폰으로 열거나 창을 좁혀 **☰** 버튼을 누르면 소개·배우는 과정·프로젝트·연락하기 메뉴가 나타납니다. HTML에 적힌 `id="menu"`와 JavaScript의 `$('#menu')`가 같은 버튼을 가리킵니다. `app.js` 35줄에서 이 버튼에 연결한 클릭 동작을 확인할 수 있습니다.

**관련 소스코드**

- [메뉴와 버튼 · `index.html` 16~17줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/index.html#L16-L17)
- [버튼 찾기 · `js/app.js` 2~5줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L2-L5)
- [클릭 연결 · `js/app.js` 35줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L35)

### 4. 화살표 함수, 구조분해 할당, `filter`와 `map`을 사용한 이유

> 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)가 왜 필요하고 어떻게 사용하는지 설명할 수 있다.

**쉽게 이해하기**

목록에서 조건에 맞는 항목을 고르는 일이 `filter`, 고른 항목을 하나씩 화면에 쓸 모양으로 바꾸는 일이 `map`입니다. 항목에서 필요한 이름만 꺼내면 긴 코드를 반복해서 적을 일이 줄어듭니다.

**구현 원리**

**화살표 함수**는 `=>` 기호로 함수를 쓰는 방법입니다. 저는 메뉴 버튼을 눌렀을 때 실행할 동작이 짧아서, 클릭을 연결하는 줄에 `() => setMenu(!state.menuOpen)`이라고 바로 적었습니다.

**구조분해 할당**은 값이 여러 개 들어 있는 묶음에서 필요한 값을 이름으로 꺼내는 방법입니다. 연락 양식의 검사 함수 `validateContact({name, email, message})`에서는 입력값 묶음에서 이름·이메일·이야기를 각각 꺼내 검사했습니다.

GitHub 저장소 목록은 두 단계로 처리했습니다. **`filter`**로 주소가 `https://github.com`에 속하는 공개 저장소만 남기고, **`map`**으로 남은 저장소를 화면에 표시할 카드로 하나씩 바꿨습니다. 코드에서 **목록에서 고르는 일**과 **카드로 바꾸는 일**을 순서대로 읽을 수 있습니다.

**예시와 확인 방법**

[연락하기](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/#contact)에서 입력칸을 비운 채 **입력 확인하기**를 누르면 이름·이메일·이야기마다 다른 안내가 나옵니다. 이 양식은 입력 형식만 검사하며 이메일을 보내지 않습니다. [프로젝트 구역](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/#projects)에서는 GitHub에서 받아 온 목록 중 조건에 맞는 저장소가 각각 한 장의 카드로 표시됩니다.

**관련 소스코드**

- [화살표 함수로 클릭 동작 연결 · `js/app.js` 35줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L35)
- [입력값 세 가지를 꺼내 검사 · `js/helpers.js` 1~10줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/helpers.js#L1-L10)
- [저장소 주소 검사 · `js/helpers.js` 11~16줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/helpers.js#L11-L16)
- [저장소를 고른 뒤 카드로 변환 · `js/app.js` 107줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L107)

### 5. `fetch`와 `async/await`로 데이터를 가져오고 결과를 화면에 표시하기

> fetch와 async/await로 비동기 데이터를 가져오고, 로딩/성공/실패 상태를 UI로 어떻게 표현했는지 설명할 수 있다.

**쉽게 이해하기**

GitHub에 공개 저장소 목록을 요청하는 동안에도 방문자는 소개 글을 읽을 수 있습니다. 이렇게 답을 기다리는 사이 다른 일을 할 수 있는 방식을 비동기라고 합니다. UI는 방문자가 보는 화면입니다.

**구현 원리**

**`fetch`**는 다른 서버에 데이터를 요청하는 명령입니다. 저는 `loadRepos()`에서 GitHub에 공개 저장소 목록을 요청했습니다. 함수에 `async`를 붙이고, 그 안에서 `await fetch(…)`로 **응답이 도착한 뒤 다음 단계로 넘어가도록** 했습니다. 응답을 기다리는 동안에도 브라우저에는 진행 안내가 표시됩니다.

요청을 보낼 때는 **불러오는 중**이라는 문구를 띄우고 버튼을 잠시 비활성화했습니다. 목록을 받으면 **저장소 개수와 카드**가 표시됩니다. 요청에 성공했지만 표시할 항목이 없으면 **공개 저장소가 없다는 안내**가 나옵니다. 연결 실패나 요청 시간 초과가 생기면 **오류 메시지와 다시 시도할 방법**을 보여줍니다.

**예시와 확인 방법**

[프로젝트 구역의 GitHub 작업 기록](https://damagez7788-cyber.github.io/codyssey-main-mission-1-1/#projects)에서 **새로 불러오기**를 누르면 요청이 끝날 때까지 버튼이 잠시 비활성화됩니다. 응답이 빠르면 로딩 문구는 짧게 보일 수 있습니다. 조회가 끝나면 표시된 개수와 카드 수가 일치하는지 확인합니다. [공개 저장소 조회 기록](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/evidence/browser-checks.md?plain=1#L11)

**관련 소스코드**

- [문구와 카드 표시 · `js/app.js` 77~82줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L77-L82)
- [데이터 요청과 성공·빈 목록·실패 처리 · `js/app.js` 96~120줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L96-L120)

### 6. 모바일 메뉴에서 이벤트 → 상태 변경 → DOM 업데이트가 이어지는 과정

> "하나의 기능"을 만들기 위해 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는지 설명할 수 있다. (React의 상태-렌더링 흐름의 기초)

**쉽게 이해하기**

버튼을 누른 사실은 이벤트, 지금 메뉴가 열려 있는지는 상태, 실제 메뉴를 보이거나 숨기는 일은 화면 갱신입니다. 같은 버튼을 두 번 눌러 처음 모습으로 돌아오는지 확인할 수 있습니다.

**구현 원리**

모바일 화면에서 **메뉴 버튼을 누르면 클릭 이벤트**가 발생하고, `addEventListener`에 연결된 `setMenu()`가 실행됩니다. 메뉴가 닫혀 있으면 이 함수가 `state.menuOpen`을 `false`에서 `true`로 바꿉니다. 이 값이 **메뉴가 열려 있는지를 기억하는 상태**입니다.

이어서 `navigation.classList.toggle('open', open)`이 메뉴 요소에 `open` 클래스를 붙입니다. **이 줄이 DOM을 업데이트하는 부분입니다.** CSS가 `open` 클래스가 있는 메뉴를 화면에 표시합니다. 버튼을 한 번 더 누르면 상태가 `false`로 바뀌고 `open` 클래스가 빠지면서 메뉴가 닫힙니다.

이처럼 **사용자의 행동으로 상태가 바뀌고, 그 상태에 맞춰 화면이 갱신되는 흐름**이 React에서 배우는 상태와 렌더링의 기초입니다.

**예시와 확인 방법**

화면을 좁혀 **☰** 버튼을 두 번 눌러 보세요. 첫 번째 클릭에는 메뉴가 열리고 두 번째 클릭에는 닫힙니다. 코드에서는 **클릭 감지(35줄) → 열림 상태 기록(30줄) → 메뉴 표시 변경(31줄)** 순서로 따라가면 됩니다. 32~33줄에서는 화면 읽기 프로그램도 현재 상태와 버튼 동작을 알 수 있도록 안내 정보를 바꿉니다. [모바일 메뉴 확인 기록](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/evidence/browser-checks.md?plain=1#L6)

**관련 소스코드**

- [클릭 이벤트 · `js/app.js` 35줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L35)
- [열림 상태와 메뉴 표시 변경 · `js/app.js` 29~34줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/js/app.js#L29-L34)
- [메뉴 표시 규칙 · `css/style.css` 3~5줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-1/blob/main/css/style.css#L3-L5)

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
