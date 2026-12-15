
# 🐼 Pink Panda Portfolio

> 배움과 도전으로 꾸준히 성장하는 개발자, 배진순입니다.

## 🩷 프로젝트 소개

Pink Panda Portfolio는 HTML, CSS, JavaScript를 활용하여 제작한 반응형 개인 포트폴리오 웹사이트입니다.

자기소개, 보유 기술, 학습 프로젝트 및 GitHub 저장소를 소개하며, PC와 모바일 환경에서 편리하게 사용할 수 있도록 제작하였습니다.

외부 프론트엔드 프레임워크 없이 순수 HTML, CSS, JavaScript를 사용하였습니다.

## 🌐 웹사이트 배포 주소

- [Pink Panda Portfolio 바로가기](https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/)
- [GitHub 저장소](https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2)

## 👩‍💻 개발자 소개

- 이름: 배진순
- 활동명: Pink Panda
- 관심 분야: AI 및 웹 개발
- 학습 기술: Python, HTML, CSS, JavaScript
- 목표: 새로운 기술을 배우며 꾸준히 성장하는 개발자

## 🛠️ 사용 기술

| 기술 | 활용 내용 |
| --- | --- |
| HTML5 | 시맨틱 웹페이지 구조 및 접근성 |
| CSS3 | 디자인, 반응형 레이아웃, 애니메이션 |
| JavaScript ES6+ | 사용자 인터랙션 및 기능 구현 |
| GitHub REST API | 공개 저장소 데이터 연동 |
| localStorage | 사용자 테마 설정 저장 |
| Git | 소스 코드 버전 관리 |
| GitHub | 원격 저장소 관리 |
| GitHub Pages | 웹사이트 배포 |
| VS Code | 소스 코드 작성 및 개발 |
| Python | 학습 및 개발 환경 지원 |

## ✨ 주요 기능

### 1. 반응형 웹 디자인

- 모바일 우선 설계
- 768px 및 1024px 반응형 분기점 적용
- Flexbox 및 CSS Grid 활용
- PC, 태블릿, 모바일 화면 지원

### 2. 모바일 햄버거 메뉴

- 모바일 메뉴 열기 및 닫기
- 메뉴 선택 시 자동 닫기
- ESC 키를 이용한 메뉴 닫기
- 화면 크기 변경에 따른 메뉴 상태 관리
- aria-expanded 접근성 속성 활용

### 3. 라이트 모드 및 다크 모드

- 테마 전환 버튼
- CSS 변수를 활용한 색상 관리
- localStorage를 이용한 테마 저장
- 새로고침 후에도 선택한 테마 유지

### 4. 스크롤 인터랙션

- 60px 스크롤 시 Header 디자인 변경
- 300px 스크롤 시 맨 위로 이동 버튼 표시
- 부드러운 화면 이동
- 맨 위로 이동 기능

### 5. 등장 애니메이션

- IntersectionObserver 활용
- threshold: 0.2 설정
- 요소가 20% 이상 화면에 표시되면 등장 효과 적용
- 자기소개, 기술 카드, 프로젝트 카드 애니메이션
- 사용자 모션 감소 설정 고려

### 6. Contact 입력값 검증

- 이름, 이메일, 메시지 입력값 검증
- 실시간 오류 메시지 표시
- 올바른 입력 시 전송 버튼 활성화
- 성공 메시지 표시 및 입력란 초기화

※ 학습용 입력 양식으로 실제 메시지는 전송되지 않습니다.

### 7. GitHub API 연동

- fetch 및 async/await 활용
- 공개 GitHub 저장소 자동 표시
- 저장소 상세 페이지 이동
- 로딩 상태 처리
- 성공 상태 처리
- 오류 상태 처리
- 빈 목록 상태 처리
- HTTP 403 오류 처리
- 다시 시도 기능
- 테스트 모드와 실제 연동 모드 구분

## 📐 주요 기능 설정값

| 항목 | 설정값 |
| --- | --- |
| 태블릿 반응형 기준 | 768px |
| PC 반응형 기준 | 1024px |
| Header 변경 기준 | 60px |
| 맨 위로 이동 버튼 기준 | 300px |
| IntersectionObserver threshold | 0.2 |
| 모바일 스크린샷 테스트 환경 | 390 × 844px |

## 📚 프로젝트 소개

| 프로젝트 | 주요 기술 |
| --- | --- |
| 파이썬 퀴즈 프로그램 | Python, JSON, Git |
| 개발자 작업실 | WSL2, Docker, Git |
| Mini NPU | Python, AI, JSON |
| Pink Panda Portfolio | HTML, CSS, JavaScript |
| Pink Panda Study | React, Supabase, JavaScript |
| Pink Panda AI | Python, API, AI |

## 📁 프로젝트 폴더 구조

```text
pink-panda-portfolio-v2/
├── css/
│   └── style.css
├── images/
│   └── profile.svg
├── js/
│   └── main.js
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── dark-mode.png
├── .gitignore
├── index.html
└── README.md
```

## 📸 실행 화면

### 🖥️ PC 라이트 모드

![PC 라이트 모드 실행 화면](screenshots/desktop.png)

### 📱 모바일 화면

![모바일 반응형 실행 화면](screenshots/mobile.png)

### 🌙 PC 다크 모드

![PC 다크 모드 실행 화면](screenshots/dark-mode.png)

## 🚀 로컬 실행 방법

1. GitHub 저장소를 복제합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. index.html 파일을 선택합니다.
4. Live Server를 실행합니다.
5. 웹브라우저에서 실행 결과를 확인합니다.

별도의 프론트엔드 프레임워크 설치는 필요하지 않습니다.

## 🔐 보안 및 개인정보 보호

- GitHub 공개 API 활용
- API 비밀 키를 소스 코드에 포함하지 않음
- .gitignore를 활용한 보안 파일 제외
- GitHub noreply 이메일 사용
- HTTPS를 통한 웹사이트 접속

## 📝 기능 테스트

- [x] HTML, CSS, JavaScript 연결
- [x] PC 및 모바일 반응형 디자인
- [x] 모바일 햄버거 메뉴
- [x] 라이트 모드 및 다크 모드
- [x] localStorage 테마 저장
- [x] Header 스크롤 디자인 변경
- [x] 맨 위로 이동 버튼
- [x] IntersectionObserver 등장 애니메이션
- [x] Contact 입력값 검증
- [x] GitHub API 연동
- [x] 로딩, 성공, 오류 및 빈 목록 처리
- [x] HTTP 403 오류 처리 및 다시 시도
- [x] GitHub Pages 배포
- [x] PC, 모바일, 다크 모드 스크린샷 저장

## 🌱 프로젝트를 통해 배운 점

이번 프로젝트를 통해 HTML, CSS, JavaScript의 역할과 연결 구조를 이해할 수 있었습니다.

반응형 웹 디자인, 사용자 인터랙션, API 데이터 처리, 상태 관리, Git 버전 관리 및 웹사이트 배포 과정을 경험하였습니다.

오류가 발생하더라도 원인을 확인하고 해결하는 과정을 통해 개발에 대한 자신감을 키울 수 있었습니다.

앞으로도 새로운 기술을 배우고 다양한 프로젝트에 도전하며 꾸준히 성장하겠습니다.

---

## 🐼 Pink Panda

**배움과 도전으로 성장하는 개발자**

Made with 🩷 by 배진순

© 2026 Pink Panda Portfolio.

---

## 🛠️ 필수 미션 요구사항 최종 보완

- 보완 완료일: 2026년 12월 15일
- 프로젝트명: Pink Panda Portfolio V2
- 학습 분야: AI/SW 기초
- 학습 구분: 웹 기초와 프론트엔드
- 미션 기준 학습시간: 80시간
- 필수/선택: 필수

### 주요 보완 내용

| 단계 | 보완 항목 | 적용 내용 |
|---|---|---|
| 95 | Footer 소셜 링크 | GitHub 프로필 및 저장소 링크 추가 |
| 96 | CSS 변수 | 폰트 및 간격 변수 정의와 적용 |
| 97 | CSS Grid | auto-fit 및 minmax 적용 |
| 98 | 햄버거 메뉴 | classList.toggle('active') 적용 |
| 99 | 동적 HTML 생성 | 안전한 innerHTML 및 템플릿 리터럴 적용 |
| 100 | 스크롤 디자인 | 테마별 헤더 배경색 변수 적용 |
| 101 | 전체 재검수 | 필수 요구사항 및 기능 테스트 |

### 최종 자체 평가

- 평가 항목: 20개
- 확인 완료: 20개
- 자체 평가 점수: 100점 / 100점
- CSS 및 JavaScript 오류: 없음
- Chrome Console 오류: 없음

※ 학습자 자체 점검 결과이며 공식 평가 점수는 아닙니다.

### 핵심 학습 성과

사용자 이벤트 → 상태 변경 → DOM 업데이트의
연결 흐름을 이해하고 실제 웹사이트에 적용하였습니다.

순수 HTML, CSS, JavaScript를 사용하여
반응형 웹사이트, 인터랙티브 UI, GitHub API 연동,
폼 유효성 검사 및 테마 상태 저장 기능을 구현하였습니다.

### 프로젝트 주소

- GitHub 저장소:
  https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2

- GitHub Pages:
  https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/

---

## 🐼 필수 미션 요구사항 보완 결과

### 1. 보완 목적

기존에 완성한 Pink Panda Portfolio V2를
실제 미션의 세부 기능 요구사항과 비교하여
부족한 부분을 확인하고 보완하였습니다.

### 2. 보완 작업 결과

- Footer에 GitHub 소셜 링크 추가
- CSS 폰트 및 간격 변수 정의와 적용
- Projects 카드에 Grid auto-fit 및 minmax 적용
- 햄버거 메뉴에 active 클래스 적용
- 안전한 innerHTML 및 템플릿 리터럴 적용
- 다크 모드 스크롤 헤더 배경색 보완

### 3. 최종 기능 검수 결과

| 검수 항목 | 자체 점검 결과 |
|---|---|
| 프로젝트 폴더 구조 | 통과 |
| HTML 시맨틱 구조 | 통과 |
| 웹 접근성 | 통과 |
| CSS 변수 및 레이아웃 | 통과 |
| 반응형 디자인 | 통과 |
| JavaScript DOM 조작 | 통과 |
| ES6+ 문법 | 통과 |
| 햄버거 메뉴 | 통과 |
| 다크 모드 및 localStorage | 통과 |
| 스크롤 인터랙션 | 통과 |
| 폼 유효성 검사 | 통과 |
| GitHub API 연동 | 통과 |
| API 오류 및 403 응답 처리 | 통과 |
| 상태 관리 및 렌더링 | 통과 |
| README 및 제출 자료 | 통과 |

### 4. 자체 평가

- 평가 항목: 20개
- 자체 평가 점수: 100점 / 100점
- 로컬 환경 기능 테스트: 완료
- 최종 재배포: 확인 예정

### 5. 최종 학습 소감

처음에는 HTML, CSS, JavaScript가 각각 어떤 역할을
하는지 이해하는 것이 쉽지 않았습니다.

하지만 포트폴리오 웹사이트를 직접 만들면서
HTML은 웹페이지의 구조를 만들고,
CSS는 디자인과 레이아웃을 담당하며,
JavaScript는 사용자와 상호작용하는 기능을
구현한다는 것을 이해하게 되었습니다.

특히 GitHub API를 연동하고 로딩, 성공, 에러,
빈 상태를 처리하면서 실제 웹서비스의
동작 원리를 배울 수 있었습니다.

오류가 발생했을 때 원인을 찾아 해결하고,
부족한 기능을 하나씩 보완하는 과정에서
문제 해결 능력과 자신감을 키울 수 있었습니다.

앞으로도 배움을 포기하지 않고 꾸준히 도전하며
React와 새로운 웹 개발 기술을 공부하겠습니다.

### 6. 최종 제출 자료

- GitHub 저장소
- GitHub Pages 배포 URL
- README.md
- FINAL_REPORT.md
- screenshots/desktop.png
- screenshots/mobile.png
- screenshots/dark-mode.png

---

작성자: 배진순 (Pink Panda)

작성일: 2026년 12월 15일


---

## 🎁 보너스 과제 1 — 프로젝트 언어별 필터링

### 1. 구현 목적

기존 Pink Panda Portfolio V2의 필수 기능을 유지하면서
GitHub 프로젝트를 프로그래밍 언어별로 선택하여
확인할 수 있는 필터링 기능을 추가하였습니다.

### 2. 구현 기능

- GitHub 저장소의 주요 프로그래밍 언어 자동 추출
- Set을 활용한 중복 언어 제거
- 언어별 필터 버튼 동적 생성
- array.filter()를 활용한 프로젝트 필터링
- 선택한 언어의 프로젝트 개수 표시
- 전체 프로젝트 목록 복원
- active 클래스를 활용한 선택 버튼 표시
- aria-pressed를 활용한 접근성 개선
- 다크 모드 필터 디자인 지원
- API 로딩, 에러, 빈 상태에서 필터 영역 숨김
- 기존 GitHub API 데이터 재사용

### 3. 사용 기술

| 기술 | 사용 목적 |
| --- | --- |
| HTML | 필터 버튼 영역 구성 |
| CSS | 필터 버튼 및 반응형 디자인 |
| JavaScript | 필터링 기능 구현 |
| Set | 중복 언어 제거 |
| filter() | 선택한 언어의 프로젝트 추출 |
| map() | 프로젝트 카드 생성 |
| forEach() | 버튼 및 카드 화면 표시 |
| addEventListener() | 버튼 클릭 이벤트 처리 |
| classList.toggle() | 선택 상태 변경 |

### 4. 상태 관리 흐름

사용자 버튼 클릭
→ selectedLanguage 상태 변경
→ array.filter() 실행
→ 프로젝트 카드 렌더링
→ 화면 업데이트

### 5. 오류 해결 및 기능 개선

#### 다크 모드 오류

- 발생 오류: Cannot set properties of null
- 발생 원인: 다크 모드 버튼과 아이콘 HTML 요소 누락
- 해결 방법: theme-toggle 및 theme-icon 요소 추가
- 해결 결과: 다크 모드 및 라이트 모드 정상 전환

#### 파비콘 오류

- 발생 오류: favicon.ico 404 Not Found
- 해결 방법: images/profile.svg를 파비콘으로 연결
- 해결 결과: 파비콘 관련 오류 해결

### 6. 기능 확인 결과

- 언어별 필터링 정상 작동
- 전체 프로젝트 복원 정상
- GitHub 저장소 6개 연결 성공
- 다크 모드 전환 정상
- 새로고침 후 테마 유지 정상
- 햄버거 메뉴 정상
- IntersectionObserver 적용 요소 14개
- IntersectionObserver threshold: 0.2
- JavaScript Console 빨간색 오류 0개

### 7. 학습 소감

이번 보너스 과제를 통해 JavaScript의 배열 메서드와
상태 관리 방법을 더욱 깊이 이해할 수 있었습니다.

특히 filter()를 활용하여 필요한 데이터만 선택하고,
사용자의 이벤트에 따라 화면을 변경하는 과정을
직접 구현할 수 있었습니다.

또한 브라우저 개발자 도구를 활용하여
오류의 원인을 분석하고 해결하는 경험을 쌓았습니다.

앞으로도 기존 기능을 유지하면서 새로운 기능을
추가하는 개발 방법을 꾸준히 학습하겠습니다.

---

작성자: 배진순 (Pink Panda)

작성일: 2026년 12월 15일

---

## 🐼 프로젝트 카드 연결 및 보너스 기능 최종 보완

### 1. 프로젝트 카드 연결

실제 GitHub 공개 저장소를 기준으로
프로젝트 소개 카드 6개를 연결했습니다.

| 프로젝트 | GitHub 저장소 |
|---|---|
| 파이썬 퀴즈 프로그램 | pink-panda-python-git |
| 개발자 작업실 | pink-panda-dev-workspace |
| Mini NPU | pink-panda-mini-npu |
| Pink Panda Portfolio V2 | pink-panda-portfolio-v2 |
| Pink Panda Portfolio V1 | pink-panda-portfolio |
| Mini NPU Guide | pink-panda-mini-npu-guide |

### 2. 추가 구현 기능

- 프로젝트 언어별 필터링
- array.filter() 활용
- 선택한 언어에 따른 프로젝트 목록 변경
- 필터링 결과에 따른 프로젝트 개수 표시
- 전체 프로젝트 목록 복원
- 프로젝트 카드 GitHub 링크 연결
- 다크 모드 버튼 복구
- 파비콘 연결

### 3. 기능 테스트 결과

- 프로젝트 카드 6개 연결: 통과
- 언어별 필터링: 통과
- 전체 목록 복원: 통과
- 모바일 화면: 통과
- 다크 모드 및 설정 유지: 통과
- 햄버거 메뉴: 통과
- Console 빨간색 오류: 0개

### 4. 보너스 기능 스크린샷

#### 전체 프로젝트

![전체 프로젝트](screenshots/projects-all.png)

#### Python 언어 필터링

![Python 필터링](screenshots/filter-python.png)

#### HTML 언어 필터링

![HTML 필터링](screenshots/filter-html.png)

#### 다크 모드 필터링

![다크 모드 필터링](screenshots/filter-dark.png)

#### 모바일 필터링

![모바일 필터링](screenshots/filter-mobile.png)

### 5. 학습 결과

사용자 이벤트에 따라 상태를 변경하고,
filter()와 map()을 활용하여 화면을
다시 렌더링하는 방법을 학습했습니다.

- 로컬 기능 테스트: 완료
- GitHub Pages 재배포: 완료

작성자: 배진순 (Pink Panda)

작성일: 2026년 12월 15일

---

## 🏆 보너스 기능 최종 배포 및 검증 결과

### GitHub Pages 배포 결과

- 배포 브랜치: main
- 기능 구현 브랜치: feature/language-filter
- 기능 구현 커밋: de0b06b
- 병합 방식: Fast-forward Merge
- 배포 번호: #6
- 배포 상태: Success
- 배포 소요 시간: 39초
- 배포 결과물 용량: 1.88 MB

### 오류 해결 과정

1. 공개 웹사이트에서 다크 모드 버튼 및 GitHub 저장소 목록 누락 확인
2. JavaScript Console 오류 확인
3. 로컬 파일과 GitHub 파일 비교
4. main 브랜치와 기능 구현 브랜치의 불일치 확인
5. Fast-forward 방식으로 main 브랜치에 병합
6. GitHub 업로드 및 Pages 재배포
7. 실제 공개 웹사이트 기능 정상 작동 확인

### 최종 기능 테스트

| 테스트 항목 | 결과 |
|---|---|
| GitHub API 연결 | 통과 |
| 전체 저장소 6개 표시 | 통과 |
| CSS 필터링 | 통과 |
| JavaScript 필터링 | 통과 |
| HTML 필터링 | 통과 |
| Python 필터링 | 통과 |
| 전체 목록 복원 | 통과 |
| 다크 모드 전환 및 설정 유지 | 통과 |
| 프로젝트 카드 6개 링크 | 통과 |
| 모바일 반응형 화면 | 통과 |
| 햄버거 메뉴 | 통과 |
| 판다 파비콘 | 통과 |
| Console 빨간색 오류 | 0개 |

### 최종 공개 웹사이트

https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/

### GitHub 저장소

https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2

- 보너스 기능 구현: 완료
- GitHub Pages 기능 배포: 완료
- 공개 웹사이트 기능 테스트: 완료
- 최종 확인 체크리스트: 17/17 완료

작성자: 배진순 (Pink Panda)
작성일: 2026년 12월 15일

---

## 🐼 네이토 사전평가 보완 사항

### 평가 항목 #6. 파일명 및 파일 구조

본 프로젝트는 HTML, CSS, JavaScript를
각각 독립적인 파일로 분리하여 구성하였다.

#### 1. 평가 기준 파일명과 실제 파일명 비교

| 평가 기준 파일명 | 실제 프로젝트 파일명 | 역할 |
|---|---|---|
| index.html | index.html | 웹페이지 구조 및 콘텐츠 |
| styles.css | css/style.css | 디자인 및 반응형 레이아웃 |
| app.js | js/main.js | 사용자 이벤트 및 동적 기능 |

#### 2. 프로젝트 파일 구조

```text
pink-panda-portfolio-v2/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.svg
├── screenshots/
├── .gitignore
├── README.md
└── FINAL_REPORT.md
```

#### 3. 파일 분리 목적

- HTML은 웹페이지의 구조와 콘텐츠를 담당한다.
- CSS는 색상, 글꼴, 간격, 반응형 디자인을 담당한다.
- JavaScript는 이벤트 처리와 동적 기능을 담당한다.
- 역할을 분리하여 코드의 가독성을 높인다.
- 기능 수정과 유지보수를 쉽게 할 수 있다.
- 파일별로 독립적인 관리가 가능하다.

#### 4. 외부 파일 연결 방법

HTML에서 CSS 파일을 다음과 같이 연결한다.

```html
<link rel="stylesheet" href="css/style.css">
```

JavaScript 파일은 defer 속성을 사용하여 연결한다.

```html
<script src="js/main.js" defer></script>
```

defer 속성을 사용하면 HTML 문서의 파싱이
완료된 후 JavaScript가 실행되도록 할 수 있다.

#### 5. 파일명 차이에 대한 설명

평가 기준의 styles.css는 본 프로젝트의
css/style.css에 해당한다.

평가 기준의 app.js는 본 프로젝트의
js/main.js에 해당한다.

파일명과 저장 경로에는 차이가 있지만
각 파일의 역할과 기능은 동일하다.

기존 프로젝트의 연결 경로와 기능을 유지하기 위해
파일명을 변경하지 않고 대응 관계를 명시하였다.

---

### 평가 항목 #9. addEventListener 사용 이유 및 이벤트 관리

#### 1. addEventListener의 개념

addEventListener는 HTML 요소 또는 브라우저에서
발생하는 이벤트를 감지하고 지정된 함수를
실행하도록 연결하는 JavaScript 메서드이다.

#### 2. addEventListener를 선택한 이유 3가지

1. HTML과 JavaScript의 역할 분리
   - HTML은 구조와 콘텐츠를 담당한다.
   - JavaScript는 이벤트와 동적 기능을 담당한다.
   - 인라인 onclick 방식보다 역할을 명확하게
     분리할 수 있다.

2. 다양한 이벤트 및 복수 리스너 지원
   - click, submit, scroll, input 등
     다양한 이벤트를 처리할 수 있다.
   - 하나의 요소에 여러 이벤트 리스너를
     등록할 수 있다.

3. 유지보수 및 이벤트 관리
   - 이벤트 처리 코드를 JavaScript에서 관리한다.
   - removeEventListener를 활용하여
     필요한 경우 이벤트 등록을 해제할 수 있다.
   - once, passive 등의 옵션을 활용할 수 있다.

#### 3. 프로젝트 이벤트 활용 사례

| 이벤트 | 적용 기능 |
|---|---|
| click | 다크 모드 전환 |
| click | 모바일 햄버거 메뉴 |
| click | 상단 이동 버튼 |
| click | GitHub 언어별 필터링 |
| click | GitHub API 재시도 |
| submit | Contact 입력 양식 제출 |
| input | Contact 입력값 실시간 검증 |
| scroll | 헤더 및 상단 이동 버튼 상태 변경 |

#### 4. 중복 이벤트 등록 방지 원칙

- 초기화 과정에서 이벤트 리스너를 한 번 등록한다.
- 반복 실행되는 함수에서 동일한 리스너를
  불필요하게 다시 등록하지 않는다.
- 상태 변경 함수와 화면 렌더링 함수를 구분한다.
- 반복 렌더링 시 기존 요소와 리스너의
  재사용 또는 제거 여부를 확인한다.
- 필요한 경우 이름이 있는 함수를 사용하여
  removeEventListener로 기존 등록을 해제한다.
- 한 번만 실행해야 하는 이벤트에는
  once 옵션을 사용할 수 있다.

#### 5. 중복 등록 방지 예시

다음 코드는 이벤트 초기화가 여러 번 호출되더라도
리스너가 중복 등록되지 않도록 하는 학습 예시이다.

```javascript
let eventInitialized = false;

const handleClick = () => {
    console.log("버튼 클릭");
};

const initializeEvents = () => {
    if (eventInitialized) {
        return;
    }

    const button = document.querySelector("#example-button");

    if (!button) {
        return;
    }

    button.addEventListener("click", handleClick);

    eventInitialized = true;
};
```

위 코드는 중복 등록 방지 원리를 설명하기 위한
예시이며 실제 프로젝트 실행 코드와는 구분한다.

#### 6. 이벤트 처리 흐름

사용자 이벤트 발생
→ 이벤트 리스너 감지
→ 이벤트 처리 함수 실행
→ 상태 변경
→ DOM 업데이트
→ 화면 변경

#### 7. 학습 결과

addEventListener를 활용하면 HTML과 JavaScript의
역할을 분리하고 사용자 이벤트를 체계적으로
관리할 수 있다는 것을 학습하였다.

또한 이벤트 리스너의 중복 등록을 방지하면
하나의 사용자 동작에 동일한 함수가 불필요하게
여러 번 실행되는 문제를 예방할 수 있다.

---

### 평가 항목 #13. Flexbox와 Grid 비교 및 적용 이유

#### 1. Flexbox의 개념

Flexbox는 요소를 가로 또는 세로 방향으로
유연하게 정렬하는 1차원 레이아웃 방식이다.

주축과 교차축을 기준으로 요소의 위치,
간격 및 정렬 방향을 관리할 수 있다.

#### 2. Grid의 개념

Grid는 행(Row)과 열(Column)을 동시에
관리할 수 있는 2차원 레이아웃 방식이다.

여러 요소를 일정한 격자 형태로 배치하고
화면 크기에 따라 열의 개수를 조절할 수 있다.

#### 3. Flexbox와 Grid 비교

| 비교 항목 | Flexbox | Grid |
|---|---|---|
| 레이아웃 차원 | 1차원 | 2차원 |
| 정렬 기준 | 주축과 교차축 | 행과 열 |
| CSS 선언 | display: flex | display: grid |
| 주요 속성 | justify-content, align-items | grid-template-columns |
| 적용 사례 | 상단 메뉴 및 버튼 정렬 | 프로젝트 카드 배치 |
| 주요 장점 | 유연한 요소 정렬 | 체계적인 격자 배치 |

#### 4. Flexbox를 선택한 이유

1. 상단 메뉴를 가로 방향으로 정렬하기 적합하다.
2. 요소 사이의 간격을 쉽게 조절할 수 있다.
3. 요소의 수직 및 수평 정렬을 관리하기 쉽다.
4. 화면 크기에 따라 배치 방향을 변경할 수 있다.
5. 메뉴와 버튼처럼 한 방향 중심의 배치에 적합하다.

#### 5. Grid를 선택한 이유

1. 여러 프로젝트 카드를 행과 열로 배치할 수 있다.
2. 카드 사이의 간격을 일정하게 관리할 수 있다.
3. 화면 크기에 따라 열의 개수를 조절할 수 있다.
4. 프로젝트 개수가 변경되어도 유연하게 배치할 수 있다.
5. 여러 콘텐츠를 체계적으로 보여주기에 적합하다.

#### 6. 실제 프로젝트 적용 사례

| 기능 | 레이아웃 방식 | 적용 이유 |
|---|---|---|
| 상단 내비게이션 | Flexbox | 메뉴의 방향 및 간격 정렬 |
| My Projects | Grid | 프로젝트 카드의 행과 열 배치 |
| GitHub Repositories | Grid | API로 불러온 저장소 카드 배치 |

#### 7. Flexbox 사용 원리 예시

```css
.example-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
}
```

justify-content는 주축 방향의 정렬을 담당하고,
align-items는 교차축 방향의 정렬을 담당한다.

#### 8. Grid 사용 원리 예시

```css
.example-project-grid {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(250px, 1fr));
    gap: 24px;
}
```

- auto-fit: 사용 가능한 공간에 맞춰 열을 배치한다.
- minmax: 열의 최소 크기와 최대 크기를 설정한다.
- 1fr: 사용 가능한 공간을 비율에 따라 분배한다.
- gap: 행과 열 사이의 간격을 설정한다.

위 CSS 코드는 레이아웃의 원리를 설명하기 위한
학습 예시이며 실제 CSS 코드와 구분한다.

#### 9. 반응형 레이아웃 적용 목적

모바일, 태블릿, 데스크톱 등 다양한 화면 크기에서
콘텐츠를 편리하게 확인할 수 있도록 설계하였다.

768px과 1024px의 반응형 브레이크포인트를
활용하여 화면 크기에 따른 디자인을 관리한다.

Flexbox와 Grid를 함께 사용하여 메뉴 정렬과
프로젝트 카드 배치를 효율적으로 구성하였다.

#### 10. 학습 결과

Flexbox와 Grid는 서로 대체하는 기술이 아니라
배치 목적에 따라 함께 사용할 수 있는 기술이다.

한 방향 중심의 요소 정렬에는 Flexbox를,
행과 열을 동시에 관리하는 카드 배치에는
Grid를 사용하는 것이 적합하다는 것을 학습하였다.

이를 통해 레이아웃의 목적에 맞는 CSS 기술을
선택하는 능력과 반응형 웹 디자인에 대한
이해를 높일 수 있었다.

---

### 평가 항목 #14. STATE 분리 목적 및 상태 관리

#### 1. STATE의 개념

STATE는 웹 애플리케이션의 현재 상황을
나타내는 데이터 또는 상태 정보이다.

사용자의 입력, 버튼 클릭, API 응답 등에 따라
상태가 변경되며 변경된 상태를 기준으로
화면을 업데이트할 수 있다.

#### 2. STATE를 분리한 이유 3가지

1. 상태 중앙관리 (Centralized State)
   - 관련 상태 정보를 하나의 객체에서 관리한다.
   - 현재 상태를 쉽게 파악할 수 있다.
   - 여러 함수에서 동일한 상태 정보를 활용한다.
   - 상태 변경 및 유지보수를 쉽게 관리한다.

2. 상태 일관성 유지 (Consistency)
   - 동일한 상태를 기준으로 UI를 구성한다.
   - 데이터와 화면 사이의 불일치를 예방한다.
   - 프로젝트 카드와 표시 개수를 일치시킨다.
   - 상태 변경에 따른 화면의 일관성을 유지한다.

3. 리렌더링 제어 (Re-rendering)
   - 상태 변경에 따라 필요한 DOM을 업데이트한다.
   - 웹페이지 전체를 새로고침하지 않아도 된다.
   - 상태 관리와 화면 렌더링의 역할을 구분한다.
   - 불필요한 화면 업데이트를 줄일 수 있다.

#### 3. 실제 프로젝트 상태 관리 사례

| 기능 | 관리하는 상태 | 화면 반영 |
|---|---|---|
| 다크 모드 | light 또는 dark | 색상 및 테마 아이콘 변경 |
| 햄버거 메뉴 | 열림 또는 닫힘 | 모바일 메뉴 표시 변경 |
| GitHub API | 로딩, 성공, 빈 목록, 오류 | 상태별 메시지 및 카드 표시 |
| 언어별 필터 | 선택한 프로그래밍 언어 | 프로젝트 카드 및 개수 변경 |
| Contact | 입력값 및 검증 결과 | 오류 또는 성공 메시지 표시 |

#### 4. GitHub API 상태 객체

본 프로젝트는 js/main.js에서 githubState라는
상태 객체를 사용하여 GitHub API 관련 상태를
별도로 관리한다.

상태 데이터와 화면 렌더링을 구분하여
현재 상태에 적합한 UI를 표시하도록 구성하였다.

#### 5. GitHub API 상태별 화면 처리

| 상태 | 의미 | 화면 처리 |
|---|---|---|
| loading | 데이터 요청 중 | 로딩 안내 메시지 표시 |
| success | 데이터 요청 성공 | 프로젝트 카드 표시 |
| empty | 저장소 목록이 비어 있음 | 빈 목록 안내 표시 |
| error | 데이터 요청 실패 | 오류 안내 및 재시도 기능 |

#### 6. 상태 객체의 학습 예시

```javascript
let exampleState = {
    status: "loading",
    repos: [],
    selectedLanguage: "전체",
    error: null
};
```

위 코드는 상태 객체의 구성 원리를 설명하기 위한
학습 예시이며 실제 프로젝트의 githubState 객체와
속성명이 완전히 동일하다는 의미는 아니다.

#### 7. 상태 변경과 렌더링의 역할 분리

상태 변경 함수는 현재 상태를 업데이트하고,
렌더링 함수는 변경된 상태를 기준으로
화면에 필요한 콘텐츠를 표시한다.

본 프로젝트에서는 setGithubState와
renderGithub를 활용하여 GitHub API 상태 변경과
화면 렌더링의 역할을 구분한다.

#### 8. 언어별 필터링의 상태 변경 흐름

사용자가 Python 필터 버튼 클릭
→ click 이벤트 감지
→ 선택한 언어 상태 변경
→ filter()로 Python 저장소 추출
→ map()으로 프로젝트 카드 생성
→ DOM 업데이트
→ 프로젝트 카드 및 개수 표시

#### 9. STATE 분리의 장점

- 상태 정보를 체계적으로 관리할 수 있다.
- 데이터와 화면의 일관성을 유지할 수 있다.
- 상태 변경 과정을 쉽게 추적할 수 있다.
- 오류 발생 시 원인을 파악하기 쉽다.
- 상태 관리와 화면 표시의 역할을 구분할 수 있다.
- 기능 확장 및 유지보수에 유리하다.

#### 10. 학습 결과

사용자 이벤트가 발생하면 상태가 변경되고,
변경된 상태를 기준으로 DOM을 업데이트하는
이벤트-상태-렌더링 구조를 학습하였다.

STATE를 분리하는 목적은 관련 상태의 중앙관리,
상태 일관성 유지, 리렌더링 제어에 있다.

이를 통해 GitHub API 연동, 언어별 필터링,
다크 모드 등의 동적 웹 기능에서 상태 관리가
중요하다는 것을 이해하였다.

---

### 평가 항목 #15. 모바일 퍼스트 설계 및 채택 이유

#### 1. 모바일 퍼스트의 개념

모바일 퍼스트(Mobile First)는 작은 화면을
기준으로 웹페이지를 먼저 설계하고,
화면 크기가 증가함에 따라 레이아웃과
디자인을 점진적으로 확장하는 방식이다.

본 프로젝트는 스마트폰, 태블릿, 데스크톱에서
사용할 수 있는 반응형 웹사이트를 목표로
모바일 퍼스트 설계 방식을 적용하였다.

#### 2. 모바일 퍼스트를 채택한 이유 3가지

1. 적응 우선 (Adaptation First)
   - 작은 화면을 기준으로 핵심 콘텐츠를 구성한다.
   - 모바일 사용자의 접근성과 편의성을 고려한다.
   - 화면 크기에 따라 레이아웃을 확장한다.
   - 다양한 기기에서 일관된 사용 경험을 제공한다.

2. 성능 고려 (Performance)
   - 모바일 환경에 필요한 기능을 우선 구성한다.
   - 불필요한 디자인 요소를 줄일 수 있다.
   - 콘텐츠의 우선순위를 명확하게 설정한다.
   - 모바일 환경의 성능 최적화에 유리하다.

   단, 모바일 퍼스트 설계 자체가 로딩 속도
   향상을 보장하는 것은 아니며 이미지 크기,
   네트워크 요청 및 JavaScript 실행 비용도
   함께 고려해야 한다.

3. 진입점 단순화 (Simplified Entry Point)
   - 모바일 화면을 기본 CSS로 구성한다.
   - 큰 화면에서 필요한 스타일만 추가한다.
   - 기본 스타일과 확장 스타일을 구분한다.
   - CSS 구조의 이해와 유지보수가 쉬워진다.

#### 3. 모바일 퍼스트와 데스크톱 퍼스트 비교

| 비교 항목 | 모바일 퍼스트 | 데스크톱 퍼스트 |
|---|---|---|
| 설계 시작점 | 작은 화면 | 큰 화면 |
| 확장 방향 | 작은 화면에서 큰 화면 | 큰 화면에서 작은 화면 |
| 미디어 쿼리 | 주로 min-width | 주로 max-width |
| 콘텐츠 구성 | 핵심 콘텐츠 우선 | 전체 화면 구성 우선 |
| 설계 특징 | 점진적 확장 | 화면 축소에 따른 재구성 |

#### 4. 반응형 브레이크포인트

본 프로젝트는 768px과 1024px의
브레이크포인트를 활용하여 화면 크기에 따른
레이아웃을 관리한다.

| 화면 너비 | 구분 | 설계 방향 |
|---|---|---|
| 768px 미만 | 모바일 | 기본 레이아웃 |
| 768px 이상 1024px 미만 | 태블릿 | 레이아웃 1차 확장 |
| 1024px 이상 | 데스크톱 | 레이아웃 2차 확장 |

#### 5. 모바일 퍼스트 CSS 학습 예시

```css
/* 모바일 기본 스타일 */
.example-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
}

/* 태블릿 화면 확장 */
@media (min-width: 768px) {
    .example-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* 데스크톱 화면 확장 */
@media (min-width: 1024px) {
    .example-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}
```

위 코드는 모바일 퍼스트 설계 원리를
설명하기 위한 학습 예시이다.

실제 프로젝트에서는 Flexbox, Grid,
auto-fit, minmax 및 미디어 쿼리를 활용하여
화면 크기에 대응하는 레이아웃을 구성하였다.

#### 6. 실제 프로젝트 적용 사례

| 기능 | 반응형 설계 적용 내용 |
|---|---|
| 내비게이션 | 모바일 햄버거 메뉴 제공 |
| Hero | 화면 크기에 대응하는 콘텐츠 배치 |
| About | 프로필 이미지 및 소개 영역 배치 |
| Skills | 보유 기술 목록의 유연한 배치 |
| My Projects | 반응형 Grid 카드 배치 |
| GitHub Repositories | 저장소 카드의 유연한 배치 |
| Contact | 모바일에서도 이용 가능한 입력 양식 |
| Footer | 화면 크기에 대응하는 하단 정보 배치 |

#### 7. 모바일 퍼스트 설계 흐름
s
모바일 화면 기준 설계
→ 핵심 콘텐츠 및 기능 구성
→ 기본 CSS 작성
→ 768px 기준 레이아웃 확장
→ 1024px 기준 레이아웃 확장
→ 다양한 화면 크기에서 기능 테스트

#### 8. 모바일 사용성 고려 사항

- 작은 화면에서도 읽기 쉬운 글자 크기를 고려한다.
- 버튼과 메뉴를 편리하게 선택할 수 있도록 한다.
- 콘텐츠의 가로 넘침을 방지한다.
- 화면 크기에 맞는 이미지 배치를 고려한다.
- Contact 입력 양식의 사용성을 고려한다.
- 햄버거 메뉴를 통해 화면 공간을 활용한다.

#### 9. 학습 결과

모바일 퍼스트는 단순히 스마트폰 화면을
작게 만드는 기술이 아니라 작은 화면에서
핵심 콘텐츠와 기능을 우선 설계하고
큰 화면으로 확장하는 설계 전략이다.

모바일 퍼스트를 채택한 핵심 이유는
적응 우선, 성능 고려, 진입점 단순화이다.

이를 통해 다양한 기기에서 사용 가능한
반응형 웹사이트의 설계 원리와
사용자 중심의 개발 방법을 학습하였다.

---

### 평가 항목 #2. 다크 모드 클래스 토글 보완

#### 1. 기존 평가에서 부족했던 점

기존에는 data-theme 속성을 활용하여
라이트 모드와 다크 모드를 전환하였다.

네이토 사전평가 결과를 바탕으로
클래스 기반 테마 전환 기능을 추가하였다.

#### 2. JavaScript 보완 내용

```javascript
const isDark = theme === "dark";
rootElement.classList.toggle("dark-mode", isDark);
```

- 다크 모드에서는 dark-mode 클래스를 추가한다.
- 라이트 모드에서는 dark-mode 클래스를 제거한다.
- 기존 data-theme 속성 기반 기능도 유지한다.
- CSS에서 클래스 기반 다크 모드를 지원한다.
- localStorage를 활용하여 테마 설정을 저장한다.

#### 3. 클래스 확인 방법

```javascript
document.documentElement.classList.contains("dark-mode")
```

| 테마 상태 | 예상 결과 |
|---|---|
| 라이트 모드 | false |
| 다크 모드 | true |

#### 4. 테마 저장값 확인 방법

```javascript
localStorage.getItem("pink-panda-theme")
```

| 테마 상태 | 예상 저장값 |
|---|---|
| 라이트 모드 | light |
| 다크 모드 | dark |

#### 5. 학습 결과

classList.toggle을 활용하여
JavaScript의 상태 변경과 CSS 클래스 기반
화면 전환의 관계를 학습하였다.

기존 기능을 유지하면서 평가 기준에 맞게
다크 모드 전환 기능을 보완하였다.
