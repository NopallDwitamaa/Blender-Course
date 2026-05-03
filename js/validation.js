const navbar = document.getElementById("navbar");
const logoBtn = document.getElementById("logoBtn");
const logoFloat = document.getElementById("logoFloat");

let lastScrollY = window.scrollY;
let isNavbarOpen = true;
let ticking = false;
let closeTimeout;

function openNavbar() {
    if (!navbar || !logoFloat || isNavbarOpen) return;

    navbar.classList.remove("nav-closed");
    logoFloat.classList.remove("is-visible");
    isNavbarOpen = true;
}

function closeNavbar() {
    if (!navbar || !logoFloat || !isNavbarOpen) return;

    navbar.classList.add("nav-closed");
    logoFloat.classList.add("is-visible");
    isNavbarOpen = false;
}

function handleScroll() {
    const currentScrollY = window.scrollY;
    const difference = currentScrollY - lastScrollY;

    if (Math.abs(difference) < 10) {
        ticking = false;
        return;
    }

    if (currentScrollY <= 40) {
        openNavbar();
    } else if (difference > 0) {
        closeNavbar();
    } else {
        openNavbar();
    }

    lastScrollY = currentScrollY;
    ticking = false;
}

window.addEventListener(
    "scroll",
    () => {
        if (!ticking) {
            requestAnimationFrame(handleScroll);
            ticking = true;
        }
    },
    { passive: true }
);

if (logoBtn) {
    logoBtn.addEventListener("click", (event) => {
        event.preventDefault();

        if (isNavbarOpen) {
            closeNavbar();
        } else {
            openNavbar();
        }
    });
}

if (logoFloat) {
    logoFloat.addEventListener("click", (event) => {
        event.preventDefault();

        openNavbar();

        clearTimeout(closeTimeout);
        closeTimeout = setTimeout(() => {
            if (window.scrollY > 40) {
                closeNavbar();
            }
        }, 2600);
    });
}

/* PAGE TRANSITION */

const transitionLinks = document.querySelectorAll("a[href]");

transitionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            href.startsWith("http") ||
            link.id === "logoBtn" ||
            link.id === "logoFloat"
        ) {
            return;
        }

        event.preventDefault();
        document.body.classList.add("page-leave");

        setTimeout(() => {
            window.location.href = href;
        }, 280);
    });
});

/* REGISTER VALIDATION */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const username = document.getElementById("username");
        const email = document.getElementById("email");
        const dob = document.getElementById("dob");
        const password = document.getElementById("password");
        const confirm = document.getElementById("confirm");
        const agree = document.getElementById("agree");
        const gender = document.querySelector('input[name="gender"]:checked');

        const userError = document.getElementById("userError");
        const emailError = document.getElementById("emailError");
        const dobError = document.getElementById("dobError");
        const genderError = document.getElementById("genderError");
        const passError = document.getElementById("passError");
        const confirmError = document.getElementById("confirmError");
        const agreeError = document.getElementById("agreeError");

        let isValid = true;

        userError.textContent = "";
        emailError.textContent = "";
        dobError.textContent = "";
        genderError.textContent = "";
        passError.textContent = "";
        confirmError.textContent = "";
        agreeError.textContent = "";

        if (username.value.trim().length < 3) {
            userError.textContent = "Username must be at least 3 characters long.";
            isValid = false;
        }

        if (!email.value.includes("@") || !email.value.includes(".")) {
            emailError.textContent = "Invalid email address.";
            isValid = false;
        }

        if (!dob.value) {
            dobError.textContent = "Date of birth is required.";
            isValid = false;
        }

        if (!gender) {
            genderError.textContent = "Select your gender first.";
            isValid = false;
        }

        if (password.value.length < 6) {
            passError.textContent = "Password must be at least 6 characters long.";
            isValid = false;
        }

        if (confirm.value !== password.value) {
            confirmError.textContent = "Confirm password does not match.";
            isValid = false;
        }

        if (!agree.checked) {
            agreeError.textContent = "You must agree to the terms and conditions.";
            isValid = false;
        }

        if (isValid) {
            alert("Register successful!");
            registerForm.reset();
            window.location.href = "index.html";
        }
    });
}
