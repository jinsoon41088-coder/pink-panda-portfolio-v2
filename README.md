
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
