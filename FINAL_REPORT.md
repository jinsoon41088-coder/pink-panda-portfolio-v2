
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
