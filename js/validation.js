const navbar = document.getElementById("navbar");
const logoBtn = document.getElementById("logoBtn");
const logoFloat = document.getElementById("logoFloat");

let lastScrollY = window.scrollY;
let isNavbarOpen = true;
let ticking = false;
let closeTimeout;

function openNavbar() {
    if (isNavbarOpen) return;

    navbar.classList.remove("nav-closed");
    logoFloat.classList.remove("is-visible");
    isNavbarOpen = true;
}

function closeNavbar() {
    if (!isNavbarOpen) return;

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

logoBtn.addEventListener("click", (event) => {
    event.preventDefault();

    if (isNavbarOpen) {
        closeNavbar();
    } else {
        openNavbar();
    }
});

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
