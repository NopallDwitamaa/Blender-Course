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
  const scrollDistance = currentScrollY - lastScrollY;

  if (Math.abs(scrollDistance) < 8) {
    ticking = false;
    return;
  }

  if (currentScrollY <= 40 || scrollDistance < 0) {
    openNavbar();
  } else {
    closeNavbar();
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
    if (!isNavbarOpen) {
      event.preventDefault();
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
      if (window.scrollY > 40) closeNavbar();
    }, 2400);
  });
}

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = link.getAttribute("target");

    const shouldSkipTransition =
      !href ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("http") ||
      target === "_blank" ||
      link.id === "logoFloat";

    if (shouldSkipTransition) return;

    event.preventDefault();

    document.body.classList.add("page-leave");

    setTimeout(() => {
      window.location.href = href;
    }, 460);
  });
});

const revealElements = document.querySelectorAll(".section-reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const registerForm = document.getElementById("registerForm");

function setError(element, message) {
  if (element) element.textContent = message;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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

    const errors = {
      username: document.getElementById("userError"),
      email: document.getElementById("emailError"),
      dob: document.getElementById("dobError"),
      gender: document.getElementById("genderError"),
      password: document.getElementById("passError"),
      confirm: document.getElementById("confirmError"),
      agree: document.getElementById("agreeError")
    };

    Object.values(errors).forEach((error) => setError(error, ""));

    let isValid = true;

    if (!username || username.value.trim().length < 3) {
      setError(errors.username, "Username must be at least 3 characters long.");
      isValid = false;
    }

    if (!email || !isValidEmail(email.value.trim())) {
      setError(errors.email, "Invalid email address.");
      isValid = false;
    }

    if (!dob || !dob.value) {
      setError(errors.dob, "Date of birth is required.");
      isValid = false;
    }

    if (!gender) {
      setError(errors.gender, "Select your gender first.");
      isValid = false;
    }

    if (!password || password.value.length < 6) {
      setError(errors.password, "Password must be at least 6 characters long.");
      isValid = false;
    }

    if (!confirm || confirm.value !== password.value) {
      setError(errors.confirm, "Confirm password does not match.");
      isValid = false;
    }

    if (!agree || !agree.checked) {
      setError(errors.agree, "You must agree to the terms and conditions.");
      isValid = false;
    }

    if (!isValid) return;

    alert("Register successful!");
    registerForm.reset();
    window.location.href = "index.html";
  });
}
