
# 🐼 Pink Panda Portfolio V2
# 최종 미션 수행 결과 보고서

## 1. 프로젝트 기본 정보

| 항목 | 내용 |
| --- | --- |
| 프로젝트명 | Pink Panda Portfolio V2 |
| 제작자 | 배진순 |
| 활동명 | Pink Panda |
| 제작 연도 | 2026년 |
| 프로젝트 유형 | 반응형 개인 포트폴리오 |
| 수행 방식 | 개인 프로젝트 |
| 개발 환경 | Windows, VS Code |
| 주요 기술 | HTML, CSS, JavaScript ES6+ |
| 배포 환경 | GitHub Pages |
| 수행 결과 | 제작 및 배포 완료 |

## 2. 프로젝트 수행 목적

HTML, CSS, JavaScript의 기본 개념을 이해하고
실제 웹사이트를 직접 제작하는 것을 목표로 하였다.

자기소개, 보유 기술, 학습 프로젝트를 소개하는
개인 포트폴리오를 제작하고, 반응형 디자인과
사용자 인터랙션을 구현하였다.

GitHub API를 활용한 외부 데이터 연동과
Git을 이용한 버전 관리, GitHub Pages를 통한
실제 웹사이트 배포 과정까지 경험하였다.

## 3. 개발 환경 및 사용 기술

- Windows 운영체제
- Visual Studio Code
- Python 개발 환경
- HTML5
- CSS3
- JavaScript ES6+
- Git
- GitHub
- GitHub REST API
- GitHub Pages
- Live Server
- localStorage
- IntersectionObserver

외부 프론트엔드 프레임워크를 사용하지 않고
순수 HTML, CSS, JavaScript로 구현하였다.

Python은 개발 및 학습 환경 지원에 활용하였다.

## 4. 미션 수행 과정

| 단계 | 수행 내용 | 결과 |
| --- | --- | --- |
| 1~22 | 개발 환경 구축 | 완료 |
| 23~76 | HTML 웹페이지 구조 제작 | 완료 |
| 77~82 | CSS 디자인 및 반응형 구현 | 완료 |
| 83~88 | JavaScript 및 GitHub API 연동 | 완료 |
| 89~90 | Git 버전 관리 및 GitHub 업로드 | 완료 |
| 91 | GitHub Pages 배포 | 완료 |
| 92 | README 및 스크린샷 작성 | 완료 |
| 93 | 필수 요구사항 최종 검수 | 완료 |
| 94 | 최종 결과 보고서 및 제출 준비 | 진행 |

## 5. 웹사이트 구성

### Header 및 Navigation

웹사이트 상단 메뉴와 페이지 이동 기능을 구현하였다.

### Hero

Pink Panda 캐릭터와 자기소개를 활용하여
개인 포트폴리오의 첫 화면을 구성하였다.

### About

판다 프로필 이미지와 자기소개를 작성하였다.

### Skills

Python, HTML, CSS, JavaScript,
Git & GitHub, Docker 등 학습 기술을 소개하였다.

### Projects

6개의 학습 프로젝트를 소개하고
GitHub API를 활용하여 공개 저장소를 표시하였다.

### Contact

이름, 이메일, 메시지 입력 양식과
실시간 입력값 검증 기능을 구현하였다.

실제 메시지를 전송하지 않는 학습용 양식이다.

### Footer

웹사이트 하단 정보와 상단 이동 기능을 구성하였다.

## 6. 주요 구현 기능

### 반응형 웹 디자인

- Mobile First 방식
- 768px 태블릿 분기점
- 1024px PC 분기점
- Flexbox 및 Grid 레이아웃
- 모바일 햄버거 메뉴

### 테마 전환 기능

- 라이트 모드
- 다크 모드
- CSS 변수 활용
- localStorage 테마 저장
- 새로고침 후 테마 유지

### 스크롤 기능

- 부드러운 화면 이동
- 60px 기준 Header 디자인 변경
- 300px 기준 상단 이동 버튼 표시
- IntersectionObserver 등장 애니메이션
- threshold: 0.2

### Contact 입력값 검증

- 이름 입력값 검증
- 이메일 형식 검증
- 메시지 입력값 검증
- 오류 메시지 표시
- 전송 버튼 상태 관리
- 성공 메시지 및 입력값 초기화

### GitHub API 연동

- fetch 및 async/await 활용
- 공개 저장소 데이터 조회
- 로딩 상태 처리
- 성공 상태 처리
- 빈 목록 상태 처리
- 오류 상태 처리
- HTTP 403 오류 대응
- 다시 시도 기능

## 7. 프로젝트 실행 결과

### PC 라이트 모드

![PC 라이트 모드](screenshots/desktop.png)

### 모바일 반응형 화면

![모바일 화면](screenshots/mobile.png)

### PC 다크 모드

![다크 모드](screenshots/dark-mode.png)

## 8. 오류 해결 및 문제 해결 경험

### Git 병합 충돌

로컬 저장소와 GitHub 원격 저장소의
초기 파일 차이로 병합 충돌이 발생하였다.

.gitignore 파일의 충돌 내용을 확인하고
필요한 설정을 유지하면서 병합을 완료하였다.

### GH007 이메일 개인정보 보호 오류

GitHub 업로드 과정에서 이메일 개인정보 보호
설정으로 인해 Push가 제한되는 문제가 발생하였다.

GitHub 개인정보 보호 설정을 유지하면서
noreply 이메일을 사용하도록 Git을 설정하였다.

백업 브랜치를 생성하고 업로드되지 않은
Commit의 이메일 정보를 수정한 후
소스 코드 변경 없이 Push에 성공하였다.

### 스크린샷 저장 위치 오류

스크린샷 저장 과정에서 지정한 위치를
열 수 없다는 경고 메시지가 발생하였다.

프로젝트 폴더의 전체 경로를 지정하고
파일 이름을 정확하게 입력하여 해결하였다.

PC, 모바일, 다크 모드 스크린샷을
모두 정상적으로 저장하였다.

## 9. 최종 자체 평가 결과

| 평가 영역 | 배점 | 자체 평가 |
| --- | --- | --- |
| HTML 구조 및 접근성 | 20점 | 20점 |
| CSS 및 반응형 디자인 | 20점 | 20점 |
| JavaScript 기능 | 30점 | 30점 |
| GitHub API 연동 | 20점 | 20점 |
| 배포 및 결과물 | 10점 | 10점 |
| 합계 | 100점 | 100점 |

총 20개 자체 점검 항목을 모두 확인하였다.

※ 위 점수는 학습자 자체 평가 결과이며,
교육기관의 공식 평가 점수는 아니다.

## 10. 최종 성과

- 개인 포트폴리오 웹사이트 제작
- 반응형 웹 디자인 구현
- JavaScript 사용자 인터랙션 구현
- GitHub API 연동 및 상태 처리
- Git 버전 관리 경험
- 병합 충돌 및 개인정보 보호 오류 해결
- GitHub Pages 실제 인터넷 배포
- README 프로젝트 설명서 작성
- PC, 모바일, 다크 모드 실행 화면 확보
- 필수 요구사항 자체 점검 완료

## 11. 학습 소감

처음 웹 개발을 공부할 때에는 HTML, CSS,
JavaScript의 역할과 코드 작성 방법이 어렵게 느껴졌다.

하지만 작은 단계부터 하나씩 실습하면서
웹페이지의 구조와 디자인, 기능이 어떻게
연결되는지 이해할 수 있었다.

프로그램을 제작하는 과정에서 여러 가지 오류가
발생하였지만 포기하지 않고 원인을 확인하며
문제를 해결하는 경험을 쌓을 수 있었다.

특히 내가 직접 작성한 코드가 실제 인터넷
웹사이트로 배포되는 과정을 경험하면서
큰 성취감과 자신감을 얻을 수 있었다.

이번 미션을 통해 개발 기술뿐만 아니라
문제 해결 능력과 꾸준히 학습하는 태도의
중요성도 배울 수 있었다.

앞으로도 새로운 기술을 배우고 다양한 프로젝트에
도전하면서 한 단계씩 성장하고 싶다.

## 12. 향후 학습 계획

- HTML, CSS, JavaScript 기초 복습
- 웹 접근성 및 사용자 경험 개선
- Git 및 GitHub 활용 능력 향상
- Python과 AI 기술 학습
- API 연동 프로젝트 추가 제작
- 개인 포트폴리오 지속적인 업데이트

## 13. 최종 제출 주소

### GitHub 소스 코드

https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2

### 실제 배포 웹사이트

https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/

### 프로젝트 설명서

README.md

### 최종 결과 보고서

FINAL_REPORT.md

### 실행 화면

- screenshots/desktop.png
- screenshots/mobile.png
- screenshots/dark-mode.png

---

# 🐼 Pink Panda

배움과 도전으로 꾸준히 성장하는 개발자

제작자: 배진순

2026년 Pink Panda Portfolio V2

---

## 🏆 최종 미션 완료 및 배포 검증 결과

### 1. 프로젝트 기본 정보

- 프로젝트명: Pink Panda Portfolio V2
- 학습자: 배진순
- 학습 분야: AI/SW 기초
- 학습 구분: 웹 기초와 프론트엔드
- 미션 기준 학습시간: 80시간
- 필수/선택: 필수
- 완료일: 2026년 12월 15일

### 2. 필수 요구사항 보완 결과

- Footer GitHub 소셜 링크 추가 완료
- CSS 폰트 및 간격 변수 적용 완료
- CSS Grid auto-fit 및 minmax 적용 완료
- 햄버거 메뉴 active 클래스 적용 완료
- 안전한 innerHTML 및 템플릿 리터럴 적용 완료
- 다크 모드 스크롤 헤더 배경색 보완 완료

### 3. GitHub Pages 배포 결과

- 배포 브랜치: main
- 확인한 배포 횟수: 4회
- 배포 성공 횟수: 4회
- 확인 시점 배포 성공률: 100%
- 최신 확인 배포 번호: #4
- 최신 확인 배포 소요 시간: 39초
- 실제 인터넷 웹사이트 접속: 정상

### 4. 실제 배포 환경 기능 테스트

| 테스트 항목 | 자체 점검 결과 |
|---|---|
| 웹사이트 접속 | 통과 |
| 데스크톱 레이아웃 | 통과 |
| 모바일 반응형 디자인 | 통과 |
| 햄버거 메뉴 | 통과 |
| 다크 모드 전환 및 설정 유지 | 통과 |
| 스크롤 헤더 배경색 변경 | 통과 |
| 스크롤 상단 이동 버튼 | 통과 |
| GitHub API 및 프로젝트 링크 | 통과 |
| Contact 폼 유효성 검사 | 통과 |
| Footer 소셜 링크 | 통과 |
| Chrome Console 오류 검사 | 통과 |

### 5. 최종 자체 평가

- 평가 항목: 20개
- 확인 완료: 20개
- 자체 평가 점수: 100점 / 100점
- 필수 요구사항 자체 점검: 완료
- 최종 재배포 및 기능 검증: 완료

※ 위 점수는 학습자 자체 평가이며 공식 평가 점수는 아닙니다.

### 6. 핵심 학습 성과

HTML의 시맨틱 구조와 웹 접근성,
CSS의 Flexbox, Grid 및 반응형 디자인,
JavaScript의 DOM 조작과 이벤트 처리,
ES6+ 문법 및 비동기 API 연동을 학습하였습니다.

사용자 이벤트 → 상태 변경 → 화면 업데이트의
흐름을 이해하고 실제 웹사이트에 적용하였습니다.

### 7. 최종 제출 주소

GitHub 저장소:
https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2

GitHub Pages:
https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/

### 8. 최종 결과물

- index.html
- css/style.css
- js/main.js
- images/profile.svg
- README.md
- FINAL_REPORT.md
- screenshots/desktop.png
- screenshots/mobile.png
- screenshots/dark-mode.png

### 9. 최종 학습 소감

처음부터 웹사이트를 직접 만들면서
웹 개발의 기본 원리를 이해할 수 있었습니다.

어려운 부분도 포기하지 않고 하나씩 해결하였으며,
실제 인터넷에서 접속할 수 있는 나만의
포트폴리오 웹사이트를 완성하였습니다.

이번 학습을 바탕으로 앞으로 React와
다양한 웹 개발 기술에도 꾸준히 도전하겠습니다.

---

작성자: 배진순 (Pink Panda)

---

## 🐼 104단계 보너스 기능 구현 및 최종 보완 결과

### 1. 보완 목적

기존 포트폴리오 웹사이트의 사용자 편의성을 향상하고,
실제 GitHub 저장소와 프로젝트 소개 영역의 연결을 강화했습니다.

### 2. 추가 구현 기능

| 번호 | 구현 기능 | 결과 |
|---|---|---|
| 1 | GitHub 프로젝트 언어별 필터링 | 완료 |
| 2 | 전체 프로젝트 목록 복원 | 완료 |
| 3 | 필터링 결과 개수 표시 | 완료 |
| 4 | 프로젝트 카드 6개 GitHub 링크 연결 | 완료 |
| 5 | 다크 모드 버튼 복구 | 완료 |
| 6 | 다크 모드 설정 유지 | 완료 |
| 7 | 파비콘 연결 | 완료 |
| 8 | 모바일 필터링 화면 확인 | 완료 |
| 9 | README 문서 보완 | 완료 |
| 10 | 보너스 기능 스크린샷 저장 | 완료 |

### 3. 프로젝트 연결 현황

| 프로젝트 | GitHub 저장소 |
|---|---|
| 파이썬 퀴즈 프로그램 | pink-panda-python-git |
| 개발자 작업실 | pink-panda-dev-workspace |
| Mini NPU | pink-panda-mini-npu |
| Pink Panda Portfolio V2 | pink-panda-portfolio-v2 |
| Pink Panda Portfolio V1 | pink-panda-portfolio |
| Mini NPU Guide | pink-panda-mini-npu-guide |

### 4. 언어별 필터링 결과

| 필터 | 표시된 프로젝트 개수 |
|---|---:|
| 전체 | 6개 |
| CSS | 1개 |
| JavaScript | 1개 |
| HTML | 2개 |
| Python | 2개 |

※ 테스트 당시 GitHub 공개 저장소를 기준으로 작성했습니다.
저장소 추가 및 변경에 따라 개수는 달라질 수 있습니다.

### 5. 활용한 JavaScript 기술

- Array.filter()를 활용한 프로젝트 필터링
- Array.map()을 활용한 프로젝트 카드 생성
- 사용자 클릭 이벤트 처리
- DOM 요소 동적 변경
- 상태 변경에 따른 화면 재렌더링
- GitHub REST API 데이터 활용
- localStorage를 활용한 테마 설정 유지

### 6. 기능 테스트 결과

- [x] 전체 프로젝트 목록 표시
- [x] 언어별 프로젝트 필터링
- [x] 프로젝트 개수 표시
- [x] 전체 프로젝트 목록 복원
- [x] 프로젝트 카드 6개 GitHub 연결
- [x] 다크 모드 전환
- [x] 다크 모드 설정 유지
- [x] 모바일 반응형 화면
- [x] 햄버거 메뉴 작동
- [x] Console 빨간색 오류 0개
- [x] README 이미지 정상 표시

### 7. 보너스 기능 스크린샷

#### 전체 프로젝트 화면

![전체 프로젝트](screenshots/projects-all.png)

#### Python 필터링 화면

![Python 필터링](screenshots/filter-python.png)

#### HTML 필터링 화면

![HTML 필터링](screenshots/filter-html.png)

#### 다크 모드 필터링 화면

![다크 모드 필터링](screenshots/filter-dark.png)

#### 모바일 필터링 화면

![모바일 필터링](screenshots/filter-mobile.png)

### 8. 학습 성과 및 소감

HTML, CSS, JavaScript를 활용하여 나만의 포트폴리오
웹사이트를 제작하고 다양한 기능을 구현했습니다.

GitHub API를 활용하여 실제 프로젝트 정보를 불러오고,
언어별로 필터링하는 기능을 추가했습니다.

오류가 발생했을 때 개발자 도구를 활용하여 원인을
찾고 해결하는 방법도 학습했습니다.

처음에는 어렵게 느껴졌지만 하나씩 문제를 해결하면서
웹 개발에 대한 자신감을 얻을 수 있었습니다.

앞으로도 꾸준히 공부하며 Pink Panda Portfolio를
발전시켜 나가겠습니다.

### 9. 프로젝트 주소

- GitHub 저장소:
  https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2

- GitHub Pages:
  https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/

### 10. 최종 진행 상태

- 필수 미션 구현: 완료
- 보너스 언어별 필터링 구현: 완료
- 프로젝트 카드 연결: 완료
- 로컬 기능 테스트: 완료
- 스크린샷 8개 준비: 완료
- README 문서 보완: 완료
- FINAL_REPORT 문서 보완: 완료
- 보너스 기능 Git 커밋: 진행 예정
- GitHub 업로드: 진행 예정
- GitHub Pages 최종 재배포: 확인 예정

---

작성자: 배진순 (Pink Panda)
작성일: 2026년 12월 15일

---

## 🐼 104단계 보너스 기능 최종 오류 해결 보고서

### 1. 오류 발생 현황

GitHub Pages에 접속했을 때 로컬 개발 환경과 달리
다크 모드 전환 버튼, GitHub 저장소 목록 및
언어별 필터 버튼이 정상적으로 표시되지 않았다.

JavaScript Console에서 다음 오류를 확인하였다.

Cannot set properties of null (setting 'textContent')

### 2. 오류 원인 분석

로컬 HTML 파일에는 theme-icon 요소가 존재했으나
GitHub Pages 배포 대상인 main 브랜치에는
해당 요소가 포함되어 있지 않았다.

보너스 기능이 feature/language-filter 브랜치에
저장되어 있었으며 main 브랜치에 병합되지 않은 것이
배포 버전 불일치의 원인이었다.

### 3. 오류 해결 방법

다음 Git 명령어를 활용하여 문제를 해결하였다.

- git fetch origin
- git branch -avv
- git switch main
- git merge --ff-only feature/language-filter
- git push origin main
- git status
- git log -1 --oneline

Fast-forward 병합을 통해 기존 커밋 기록과
프로젝트 파일을 유지하면서 최신 기능을
main 브랜치에 반영하였다.

### 4. GitHub Pages 재배포 결과

| 항목 | 결과 |
|---|---|
| 배포 번호 | #6 |
| 배포 브랜치 | main |
| 기능 구현 커밋 | de0b06b |
| 배포 상태 | Success |
| 전체 배포 소요 시간 | 39초 |
| build | 성공 (22초) |
| report-build-status | 성공 (5초) |
| deploy | 성공 (9초) |
| 배포 결과물 | 1.88 MB |
| 누적 배포 성공 | 6회 |
| 배포 경고 | Node.js 20 지원 중단 관련 1개 |

Node.js 관련 경고가 있었으나 배포 작업은
정상적으로 완료되었다.

### 5. 실제 공개 웹사이트 최종 검증

- GitHub API 연결: 정상
- 저장소 6개 표시: 정상
- 언어별 필터링: 정상
- 프로젝트 개수 표시: 정상
- 전체 목록 복원: 정상
- 프로젝트 카드 링크 6개: 정상
- 다크 모드 전환: 정상
- 다크 모드 설정 유지: 정상
- 모바일 반응형 디자인: 정상
- 햄버거 메뉴: 정상
- 판다 파비콘: 정상
- Console 빨간색 오류: 0개
- 최종 확인 체크리스트: 17/17 완료

### 6. 최종 스크린샷 목록

| 파일명 | 설명 |
|---|---|
| desktop.png | 데스크톱 화면 |
| mobile.png | 모바일 화면 |
| dark-mode.png | 다크 모드 화면 |
| projects-all.png | 전체 저장소 목록 |
| filter-python.png | Python 필터링 |
| filter-html.png | HTML 필터링 |
| filter-dark.png | 다크 모드 필터링 |
| filter-mobile.png | 모바일 필터링 |

총 8개의 스크린샷을 준비하였다.

### 7. 학습 성과 및 소감

이번 실습을 통해 HTML, CSS, JavaScript를 활용한
반응형 웹사이트 제작뿐만 아니라 GitHub API 연동,
배열 필터링, 상태 관리 및 화면 렌더링을 학습하였다.

또한 실제 배포 과정에서 발생한 오류를 분석하면서
Git 브랜치 관리, Fast-forward 병합, GitHub Pages
재배포 및 개발자 도구 활용 방법을 익혔다.

오류가 발생하더라도 포기하지 않고 원인을 찾아
해결하는 개발 과정의 중요성을 배울 수 있었다.

### 8. 최종 완료 현황

- 필수 미션 구현: 완료
- 보너스 언어별 필터링 기능: 완료
- Git 브랜치 병합: 완료
- GitHub Pages 기능 배포: 완료
- 공개 웹사이트 기능 검증: 완료
- 최종 문서 갱신 및 업로드: 완료
- 최종 문서 GitHub 업로드 확인 예정

### 9. 프로젝트 주소

GitHub 저장소:
https://github.com/jinsoon41088-coder/pink-panda-portfolio-v2

공개 웹사이트:
https://jinsoon41088-coder.github.io/pink-panda-portfolio-v2/

작성자: 배진순 (Pink Panda)
작성일: 2026년 12월 15일

---

## 🐼 네이토 사전평가 결과 및 보완 보고서

### 1. 기존 사전평가 결과

| 구분 | 결과 |
|---|---|
| 전체 평가 항목 | 15개 |
| PASS | 9개 |
| FAIL | 6개 |
| 기존 평가 점수 | 60% |
| 목표 평가 점수 | 100% |

### 2. 평가 항목별 보완 결과

| 평가 항목 | 보완 내용 | 작업 상태 |
|---|---|---|
| #2 | 다크 모드 클래스 토글 추가 | 완료 |
| #6 | 기준 파일명과 실제 파일명 대응 설명 | 완료 |
| #9 | 이벤트 사용 이유 및 중복 등록 방지 설명 | 완료 |
| #13 | Flexbox와 Grid 비교 및 선택 이유 | 완료 |
| #14 | STATE 중앙관리, 일관성, 리렌더링 설명 | 완료 |
| #15 | 모바일 퍼스트 채택 이유 설명 | 완료 |

### 3. 보완 작업 결과

- 전체 보완 대상: 6개
- 보완 작업 완료: 6개
- 보완 작업 완료율: 100%
- 기존 HTML 구조 유지
- JavaScript 다크 모드 기능 보완
- CSS 클래스 기반 테마 지원
- README.md 기술 설명 보완

### 4. 로컬 웹페이지 최종 검사 결과

| 검사 항목 | 결과 |
|---|---|
| VS Code 오류 검사 | 오류 0개 |
| VS Code 경고 검사 | 경고 0개 |
| Console 실행 오류 | 오류 0개 |
| 라이트 모드 | 정상 |
| 다크 모드 | 정상 |
| 테마 설정 저장 및 복원 | 정상 |
| 모바일 반응형 디자인 | 정상 |
| 햄버거 메뉴 | 정상 |
| 상단 내비게이션 | 정상 |
| 스크롤 헤더 변화 | 정상 |
| 상단 이동 버튼 | 정상 |
| 콘텐츠 등장 효과 | 정상 |
| 프로젝트 카드 링크 | 정상 |
| GitHub API 연동 | 정상 |
| 언어별 필터링 | 정상 |
| Contact 입력값 검증 | 정상 |
| Contact 성공 메시지 | 정상 |
| Footer 링크 | 정상 |

### 5. 최종 작업 진행 상황

| 작업 항목 | 진행 상태 |
|---|---|
| 네이토 FAIL 항목 6개 보완 | 완료 |
| VS Code 오류 검사 | 완료 |
| Live Server 기능 검사 | 완료 |
| Console 오류 검사 | 완료 |
| 전체 웹페이지 기능 검사 | 완료 |
| 문서 최종 검사 | 진행 중 |
| Git 변경 사항 검사 | 예정 |
| Git 커밋 | 예정 |
| main 브랜치 병합 | 예정 |
| GitHub 업로드 | 예정 |
| GitHub Pages 재배포 | 예정 |
| 네이토 사전평가 재실시 | 예정 |

### 6. 학습 성과

네이토 사전평가에서 부족했던 항목을
분석하고 코드와 기술 설명을 보완하였다.

기능 구현뿐만 아니라 기술을 선택한 이유,
설계 목적, 상태 관리 방법 등을 설명하는
것도 중요하다는 점을 학습하였다.

기존 기능을 유지하면서 새로운 기능을
보완하고 오류를 검사하는 경험을 쌓았다.

### 7. 최종 목표

네이토 사전평가 15개 항목 모두 PASS를
목표로 한다.

보완 작업 완료율과 실제 평가 점수는
구분하며 최종 평가 결과는 재평가 이후
기록할 예정이다.

- 작성자: 배진순 (Pink Panda)
- 작성일: 2026년 12월 15일
