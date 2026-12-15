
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
