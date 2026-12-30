
"use strict";

/* ========================================
   Pink Panda Portfolio
   JavaScript 기능 구현
======================================== */

console.log("🐼 Pink Panda Portfolio JavaScript 연결 성공!");


/* ========================================
   1. 모바일 햄버거 메뉴
======================================== */

// HTML 요소 가져오기
const menuToggle = document.querySelector("#menu-toggle");

const mainNav = document.querySelector("#main-nav");

const navLinks = document.querySelectorAll("#main-nav a");

// 화면 크기 기준
const desktopMedia = window.matchMedia("(min-width: 768px)");


// 메뉴 상태 변경 함수
const setMenuOpen = (isOpen) => {

    mainNav.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

};


// 햄버거 버튼 클릭
menuToggle.addEventListener("click", () => {

    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    setMenuOpen(!isOpen);

});


// 이동 메뉴 클릭 시 메뉴 닫기
navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        setMenuOpen(false);

    });

});


// ESC 키를 누르면 메뉴 닫기
document.addEventListener("keydown", (event) => {

    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isOpen) {

        setMenuOpen(false);
        menuToggle.focus();

    }

});


// 화면 크기가 변경되면 메뉴 초기화
desktopMedia.addEventListener("change", () => {

    setMenuOpen(false);

});


// 모바일 메뉴 활성화
setMenuOpen(false);

document.documentElement.classList.add("js-enabled");

menuToggle.hidden = false;

/* ========================================
   2. 라이트 모드 및 다크 모드
======================================== */

// HTML 요소 가져오기
const themeToggle = document.querySelector("#theme-toggle");

const themeIcon = document.querySelector("#theme-icon");

const rootElement = document.documentElement;

// 테마 저장 이름
const THEME_KEY = "pink-panda-theme";


// 테마 상태 변경 함수
const applyTheme = (theme) => {
const isDark = theme === "dark";
    // 다크 모드 상태에 따라 CSS 클래스 추가 및 제거
rootElement.classList.toggle("dark-mode", isDark);

    rootElement.setAttribute(
        "data-theme",
        isDark ? "dark" : "light"
    );

    themeIcon.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeToggle.title =
        isDark ? "라이트 모드로 변경" : "다크 모드로 변경";

};


// 테마 저장 함수
const saveTheme = (theme) => {

    try {

        localStorage.setItem(THEME_KEY, theme);

    } catch (error) {

        console.warn(
            "테마 설정을 저장하지 못했습니다.",
            error
        );

    }

};


// 저장된 테마 불러오기
const loadTheme = () => {

    try {

        const savedTheme = localStorage.getItem(THEME_KEY);

        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }

        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";

    } catch (error) {

        console.warn(
            "테마 설정을 불러오지 못했습니다.",
            error
        );

        return "light";

    }

};


// 초기 테마 설정
let currentTheme = loadTheme();

applyTheme(currentTheme);


// 테마 전환 버튼 클릭
themeToggle.addEventListener("click", () => {

    currentTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(currentTheme);

    saveTheme(currentTheme);

    console.log(`🐼 현재 테마: ${currentTheme}`);

});


// 테마 버튼 활성화
themeToggle.hidden = false;

console.log("🐼 테마 전환 기능 연결 성공!");

/* ========================================
   3. 스크롤 감지 및 맨 위로 이동
======================================== */

(() => {

    // HTML 요소 가져오기
    const scrollHeader =
        document.querySelector("#site-header");

    const scrollTopButton =
        document.querySelector("#scroll-top");


    // 스크롤 기준값 설정
    const HEADER_THRESHOLD = 60;

    const SCROLL_TOP_THRESHOLD = 300;


    // HTML 요소 연결 확인
    if (!scrollHeader || !scrollTopButton) {

        console.warn("스크롤 관련 요소를 찾지 못했습니다.");

        return;

    }


    // 스크롤 상태 확인 함수
    const updateScrollState = () => {

        const scrollPosition = window.scrollY;


        // 60px 이상이면 Header 디자인 변경
        scrollHeader.classList.toggle(
            "scrolled",
            scrollPosition >= HEADER_THRESHOLD
        );


        // 300px 이상이면 맨 위로 이동 버튼 표시
        scrollTopButton.hidden =
            scrollPosition < SCROLL_TOP_THRESHOLD;

    };


    // 스크롤 이벤트 감지
    window.addEventListener(
        "scroll",
        updateScrollState,
        { passive: true }
    );


    // 맨 위로 이동 버튼 클릭
    scrollTopButton.addEventListener("click", () => {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reduceMotion ? "instant" : "smooth"

        });

        console.log("🐼 맨 위로 이동!");

    });


    // 페이지 실행 시 초기 상태 확인
    updateScrollState();


    console.log("🐼 스크롤 감지 기능 연결 성공!");

})();

/* ========================================
   4. IntersectionObserver 등장 효과
======================================== */

(() => {

    // 등장 효과를 적용할 HTML 요소
    const revealElements = document.querySelectorAll(
        ".about-profile, " +
        ".about-text, " +
        ".skill-card, " +
        ".project-card"
    );


    // 움직임 최소화 설정 확인
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // IntersectionObserver 지원 여부 확인
    if (
        !("IntersectionObserver" in window) ||
        reduceMotion
    ) {

        console.log(
            "🐼 등장 효과 없이 콘텐츠를 표시합니다."
        );

        return;

    }


    // IntersectionObserver 옵션
    const observerOptions = {

        root: null,

        rootMargin: "0px",

        threshold: 0.2

    };


    // 화면 등장 감지 함수
    const handleIntersection = (entries, observer) => {

        entries.forEach((entry) => {

            // 화면에 20% 이상 들어왔는지 확인
            if (
                entry.isIntersecting &&
                entry.intersectionRatio >= 0.2
            ) {

                // 등장 애니메이션 실행
                entry.target.classList.add(
                    "is-visible"
                );


                // 한 번 등장한 요소는 관찰 종료
                observer.unobserve(entry.target);

            }

        });

    };


    // IntersectionObserver 생성
    const revealObserver = new IntersectionObserver(

        handleIntersection,

        observerOptions

    );


    // 모든 대상 요소 관찰 시작
    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    // 연결 성공 메시지
    console.log(
        "🐼 IntersectionObserver 연결 성공!"
    );

    console.log(
        `🐼 등장 효과 적용 요소: ${revealElements.length}개`
    );

    console.log(
        "🐼 등장 기준 threshold: 0.2 (20%)"
    );

})();

/* ========================================
   5. Contact 입력값 검증
======================================== */

(() => {

    // HTML 요소 가져오기
    const contactForm =
        document.querySelector("#contact-form");

    const nameInput =
        document.querySelector("#name");

    const emailInput =
        document.querySelector("#email");

    const messageInput =
        document.querySelector("#message");

    const submitButton =
        document.querySelector("#submit-button");

    const formStatus =
        document.querySelector("#form-status");


    // 오류 메시지 요소
    const nameError =
        document.querySelector("#name-error");

    const emailError =
        document.querySelector("#email-error");

    const messageError =
        document.querySelector("#message-error");


    // HTML 연결 확인
    if (
        !contactForm ||
        !nameInput ||
        !emailInput ||
        !messageInput ||
        !submitButton ||
        !formStatus ||
        !nameError ||
        !emailError ||
        !messageError
    ) {

        console.warn(
            "Contact 관련 요소를 찾지 못했습니다."
        );

        return;

    }


    // JavaScript 검증 사용
    contactForm.noValidate = true;


    // 접근성 설정
    nameInput.setAttribute(
        "aria-describedby",
        "name-error"
    );

    emailInput.setAttribute(
        "aria-describedby",
        "email-error"
    );

    messageInput.setAttribute(
        "aria-describedby",
        "message-error"
    );


    // 이메일 형식 검사
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // 입력란별 검증 규칙
    const fields = [

        {
            input: nameInput,
            error: nameError,
            validate: (value) => value.length >= 2,
            message: "이름은 2글자 이상 입력해 주세요."
        },

        {
            input: emailInput,
            error: emailError,
            validate: (value) => emailPattern.test(value),
            message: "올바른 이메일 주소를 입력해 주세요."
        },

        {
            input: messageInput,
            error: messageError,
            validate: (value) => value.length >= 10,
            message: "메시지는 10글자 이상 입력해 주세요."
        }

    ];


    // 입력값 검증 함수
    const validateField = (field) => {

        const {
            input,
            error,
            validate,
            message
        } = field;

        const value = input.value.trim();

        const isValid = validate(value);


        // 정상 및 오류 클래스 변경
        input.classList.toggle(
            "is-valid",
            isValid
        );

        input.classList.toggle(
            "is-invalid",
            !isValid
        );


        // 오류 메시지 표시
        error.textContent =
            isValid ? "" : message;


        // 접근성 상태 변경
        input.setAttribute(
            "aria-invalid",
            String(!isValid)
        );

        return isValid;

    };

    let isSubmitting = false;
    // 전송 버튼 상태 확인
    const updateSubmitButton = () => {

        const allValid = fields.every(
            ({ input, validate }) =>
                validate(input.value.trim())
        );

        submitButton.disabled = !allValid || isSubmitting;

        return allValid;

    };


    // 성공 메시지 초기화
    const clearSuccessMessage = () => {

        formStatus.textContent = "";

        formStatus.classList.remove("success");

    };


    // 실시간 입력값 검증
    fields.forEach((field) => {

        field.input.addEventListener(
            "input",
            () => {

                validateField(field);

                updateSubmitButton();

                clearSuccessMessage();

            }
        );


        // 입력란에서 벗어날 때 검증
        field.input.addEventListener(
            "blur",
            () => {

                validateField(field);

                updateSubmitButton();

            }
        );

    });


    // 전송 버튼 클릭 및 제출 처리
    contactForm.addEventListener(
        "submit",
        async (event) => {

            // 실제 메시지 전송 방지
            event.preventDefault();
            if (isSubmitting) {
                return;
            }

            // 모든 입력란 검증
            const results = fields.map(
                (field) => validateField(field)
            );

            const allValid = results.every(
                (result) => result
            );

            updateSubmitButton();


            // 잘못된 입력값이 있으면 제출 중단
            if (!allValid) {

                const invalidIndex =
                    results.indexOf(false);

                fields[invalidIndex].input.focus();

                return;

            }


            // Formspree 실제 메시지 전송
            isSubmitting = true;
            updateSubmitButton();
            formStatus.classList.remove("success");
            formStatus.textContent = "메시지를 전송하고 있습니다...";

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("메시지 전송 실패");
                }

                formStatus.textContent =
                    "🐼 메시지가 성공적으로 전송되었습니다!";

                formStatus.classList.add("success");

            } catch (error) {
                formStatus.textContent =
                    "메시지 전송에 실패했습니다. 다시 시도해 주세요.";

                console.error(error);
                return;
            } finally {
                isSubmitting = false;
                updateSubmitButton();
            }


            // 입력 양식 초기화
            contactForm.reset();


            // 입력란 디자인 초기화
            fields.forEach(({ input, error }) => {

                input.classList.remove(
                    "is-valid",
                    "is-invalid"
                );

                input.removeAttribute(
                    "aria-invalid"
                );

                error.textContent = "";

            });


            // 전송 버튼 다시 비활성화
            updateSubmitButton();


            console.log(
                "🐼 Contact 입력값 검증 성공!"
            );

        }
    );


    // 최초 전송 버튼 상태 설정
    updateSubmitButton();


    console.log(
        "🐼 Contact 입력값 검증 기능 연결 성공!"
    );

})();

/* ========================================
   6. GitHub API 저장소 연동
======================================== */

(() => {

    // 본인의 GitHub 사용자 아이디 입력
   const GITHUB_USERNAME = "jinsoon41088-coder";

    // 테스트 모드: 실제 연결은 live
    const TEST_MODE = "live";


    // GitHub API 주소
    const API_URL =
        `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos` +
        "?sort=updated&direction=desc&per_page=12";


    // HTML 요소 가져오기
    const githubStatus =
        document.querySelector("#github-status");

    const githubRepos =
        document.querySelector("#github-repos");

    const githubRetry =
        document.querySelector("#github-retry");


    // HTML 연결 확인
    if (
        !githubStatus ||
        !githubRepos ||
        !githubRetry
    ) {

        console.warn(
            "GitHub 관련 HTML 요소를 찾지 못했습니다."
        );

        return;

    }


    // GitHub API 상태 관리
    let githubState = {

        status: "loading",

        repos: [],

        error: ""

    };


    /* ====================================
       저장소 카드 생성
    ==================================== */

    
    const createRepoCard = (repo) => {

        // 구조 분해 할당
        const {
            name,
            description,
            language,
            stargazers_count,
            forks_count,
            html_url
        } = repo;

        // 카드 생성
        const card = document.createElement("article");
        card.className = "github-card";

        // 안전한 HTML 템플릿 리터럴
        card.innerHTML = `
            <h4>📂 ${escapePortfolioHTML(name)}</h4>

            <p class="github-description">
                ${escapePortfolioHTML(
                    description || "등록된 설명이 없습니다."
                )}
            </p>

            <div class="github-meta">
                <span class="github-language">
                    ${escapePortfolioHTML(
                        language || "언어 미지정"
                    )}
                </span>

                <span>
                    ⭐ ${escapePortfolioHTML(stargazers_count ?? 0)}
                </span>

                <span>
                    🍴 ${escapePortfolioHTML(forks_count ?? 0)}
                </span>
            </div>
        `;

        // 저장소 이동 링크
        const link = document.createElement("a");

        link.className = "github-link";
        link.textContent = "저장소 보기 ↗";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.setAttribute(
            "aria-label",
            `${name} GitHub 저장소 보기`
        );

        // 안전한 GitHub 주소만 연결
        try {
            const url = new URL(html_url);

            if (
                url.protocol === "https:" &&
                url.hostname === "github.com"
            ) {
                link.href = url.href;
            } else {
                link.hidden = true;
            }

        } catch {
            link.hidden = true;
        }

        // 카드에 링크 추가
        card.appendChild(link);

        return card;

    };



    /* ====================================
       현재 상태에 따른 화면 표시
    ==================================== */

// ========================================
// 보너스: GitHub 언어별 필터 상태
// ========================================

const githubFilters =
    document.querySelector("#github-filters");

const githubFilterCount =
    document.querySelector("#github-filter-count");

let selectedLanguage = "전체";

const getRepoLanguage = (repo) =>
    repo.language || "언어 미지정";


    const renderGithub = () => {

        const {
            status,
            repos,
            error
        } = githubState;


        // 기존 저장소 화면 초기화
        githubRepos.replaceChildren();

        githubStatus.dataset.state = status;

        githubRetry.hidden = true;


        // 로딩 상태
        if (status === "loading") {

            githubStatus.textContent =
                "🐼 GitHub 저장소를 불러오는 중...";

            return;

        }


        // 오류 상태
        if (status === "error") {

            githubStatus.textContent = error;

            githubRetry.hidden = false;

            return;

        }


        // 빈 목록 상태
        if (status === "empty") {

            githubStatus.textContent =
                "표시할 공개 저장소가 없습니다.";

            return;

        }


        // 성공 상태
       
    // 성공 상태 + 언어별 필터링
    if (status === "success") {

        // 전체 저장소 개수 표시
        githubStatus.textContent =
            `🐼 저장소 ${repos.length}개를 불러왔습니다.`;

        // 저장소 언어 목록 생성 및 중복 제거
        const languages = [
            "전체",
            ...new Set(
                repos.map((repo) =>
                    getRepoLanguage(repo)
                )
            )
        ];

        // 선택한 언어가 목록에 없으면 초기화
        if (!languages.includes(selectedLanguage)) {
            selectedLanguage = "전체";
        }

        // 필터 버튼 영역 초기화
        githubFilters.textContent = "";

        // 언어별 필터 버튼 생성
        languages.forEach((language) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.classList.add(
                "github-filter-button"
            );

            button.textContent = language;

            const isActive =
                selectedLanguage === language;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

            // 필터 버튼 클릭 이벤트
            button.addEventListener("click", () => {

                selectedLanguage = language;

                renderGithub();

                // 다시 생성된 버튼으로 포커스 복원
                const activeButton =
                    githubFilters.querySelector(
                        ".active"
                    );

                activeButton?.focus();

            });

            githubFilters.appendChild(button);

        });

        // 필터 영역 표시
        githubFilters.hidden = false;
        githubFilterCount.hidden = false;

        // 선택한 언어의 프로젝트만 추출
        const filteredRepos = repos.filter((repo) => {

            return selectedLanguage === "전체"
                || getRepoLanguage(repo)
                    === selectedLanguage;

        });

        // 필터링된 프로젝트 개수 표시
        githubFilterCount.textContent =
            `${filteredRepos.length}개 / 전체 ${repos.length}개 프로젝트`;

        // 기존 카드 제거
        githubRepos.textContent = "";

        // 필터링 결과가 없는 경우
        if (filteredRepos.length === 0) {

            githubRepos.textContent =
                "해당 언어의 프로젝트가 없습니다.";

            return;

        }

        // 필터링된 데이터를 카드로 변환
        const cards = filteredRepos.map(
            (repo) => createRepoCard(repo)
        );

        // 프로젝트 카드 화면에 표시
        cards.forEach((card) => {

            githubRepos.appendChild(card);

        });

    }


    };


    /* ====================================
       상태 변경 함수
    ==================================== */

    const setGithubState = (newState) => {

        githubState = {

            ...githubState,

            ...newState

        };

        renderGithub();

    };


    /* ====================================
       GitHub API 요청 함수
    ==================================== */

    const fetchGithubRepos = async () => {

        setGithubState({

            status: "loading",

            repos: [],

            error: ""

        });


        try {

            // 학습용 테스트 상태
            if (TEST_MODE !== "live") {

                await new Promise(
                    (resolve) => setTimeout(resolve, 1000)
                );

                if (TEST_MODE === "loading") {

                    return;

                }

                if (TEST_MODE === "empty") {

                    setGithubState({

                        status: "empty",

                        repos: []

                    });

                    return;

                }

                if (TEST_MODE === "403") {

                    throw new Error(
                        "403 — API 접근이 제한되었습니다. " +
                        "요청 한도와 접근 권한을 확인해 주세요."
                    );

                }

                if (TEST_MODE === "error") {

                    throw new Error(
                        "저장소를 불러오지 못했습니다. " +
                        "인터넷 연결을 확인해 주세요."
                    );

                }

            }


            // 사용자 아이디 확인
            if (
                GITHUB_USERNAME === "YOUR_GITHUB_USERNAME" ||
                !GITHUB_USERNAME.trim()
            ) {

                throw new Error(
                    "main.js에 GitHub 사용자 아이디를 입력해 주세요."
                );

            }


            // GitHub API 요청
            const response = await fetch(API_URL, {

                headers: {

                    Accept: "application/vnd.github+json"

                }

            });


            // 403 및 429 오류 처리
            if (
                response.status === 403 ||
                response.status === 429
            ) {

                const remaining = response.headers.get(
                    "x-ratelimit-remaining"
                );

                if (remaining === "0") {

                    throw new Error(
                        `${response.status} — API 요청 한도를 초과했습니다. ` +
                        "잠시 후 다시 시도해 주세요."
                    );

                }

                throw new Error(
                    `${response.status} — API 접근 또는 요청이 제한되었습니다. ` +
                    "잠시 후 다시 시도해 주세요."
                );

            }


            // 사용자 아이디 오류
            if (response.status === 404) {

                throw new Error(
                    "GitHub 사용자를 찾을 수 없습니다. " +
                    "사용자 아이디를 확인해 주세요."
                );

            }


            // 기타 HTTP 오류
            if (!response.ok) {

                throw new Error(
                    `GitHub API 오류: ${response.status}`
                );

            }


            // JSON 데이터 변환
            const data = await response.json();


            // 배열 데이터 확인
            if (!Array.isArray(data)) {

                throw new Error(
                    "올바른 저장소 데이터를 받지 못했습니다."
                );

            }


            // 빈 저장소 목록 처리
            if (data.length === 0) {

                setGithubState({

                    status: "empty",

                    repos: []

                });

                return;

            }


            // 저장소 불러오기 성공
            setGithubState({

                status: "success",

                repos: data

            });


            console.log(
                `🐼 GitHub 저장소 ${data.length}개 연결 성공!`
            );


        } catch (error) {

            // 네트워크 오류 안내
            const message =
                error instanceof TypeError
                    ? "네트워크 연결을 확인하고 다시 시도해 주세요."
                    : error.message;


            setGithubState({

                status: "error",

                repos: [],

                error: message

            });


            console.warn(
                "GitHub API:",
                message
            );

        }

    };


    /* ====================================
       다시 시도 버튼 연결
    ==================================== */

    githubRetry.addEventListener(
        "click",
        fetchGithubRepos
    );


    // 페이지 실행 시 저장소 불러오기
    fetchGithubRepos();


    console.log(
        "🐼 GitHub API 기능 연결 완료!"
    );

})();

// ========================================
// 필수 미션 보완 5. 안전한 HTML 렌더링
// ========================================

// HTML 특수문자를 안전한 문자로 변환
function escapePortfolioHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// Hero 제목 타이핑 효과
document.addEventListener("DOMContentLoaded", () => {
    const typingTitle = document.querySelector("#typing-title");

    if (!typingTitle) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const originalText = typingTitle.textContent;
    let typingIndex = 0;

    typingTitle.textContent = "";

    const typingTimer = setInterval(() => {
        typingTitle.textContent += originalText.charAt(typingIndex);
        typingIndex++;

        if (typingIndex >= originalText.length) {
            clearInterval(typingTimer);
        }
    }, 120);
});