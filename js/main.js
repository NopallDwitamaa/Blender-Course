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

if (navbar) {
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
}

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

function getCurrentPageName() {
  const pageName = window.location.pathname.split("/").pop();
  return pageName || "index.html";
}

function setActiveNavigation() {
  const currentPage = getCurrentPageName();

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    const linkPage = href.split("?")[0];
    const isCourseDetail =
      currentPage === "course-detail.html" && linkPage === "course.html";
    const isActive = linkPage === currentPage || isCourseDetail;

    if (isActive) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function markPageReady() {
  document.body.classList.add("page-ready");
}

setActiveNavigation();

if (document.readyState === "complete") {
  markPageReady();
} else {
  window.addEventListener("load", markPageReady, { once: true });
}

window.addEventListener("pageshow", markPageReady);

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = link.getAttribute("target");

    if (!href) return;

    if (href.startsWith("#")) {
      event.preventDefault();
      if (href.length > 1) {
        const section = document.querySelector(href);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      return;
    }

    const shouldSkipTransition =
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

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-revealed"));
}

const courseSearch = document.getElementById("courseSearch");
const courseGrid = document.getElementById("courseGrid");
const courseEmpty = document.getElementById("courseEmpty");
const courseFilters = document.querySelectorAll("[data-course-filter]");

if (courseGrid) {
  const courseCards = courseGrid.querySelectorAll(".course-product-card");
  let activeFilter = "all";

  const applyCourseFilter = () => {
    const keyword = courseSearch ? courseSearch.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    courseCards.forEach((card) => {
      const title = (card.dataset.title || "").toLowerCase();
      const categories = (card.dataset.category || "").toLowerCase().split(" ");
      const searchableText = `${title} ${card.textContent}`.toLowerCase();

      const matchesKeyword = searchableText.includes(keyword);
      const matchesCategory =
        activeFilter === "all" || categories.includes(activeFilter);

      const shouldShow = matchesKeyword && matchesCategory;

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    if (courseEmpty) {
      courseEmpty.hidden = visibleCount > 0;
    }
  };

  if (courseSearch) {
    courseSearch.addEventListener("input", applyCourseFilter);
  }

  courseFilters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      activeFilter = filterButton.dataset.courseFilter || "all";

      courseFilters.forEach((button) => button.classList.remove("is-active"));
      filterButton.classList.add("is-active");

      applyCourseFilter();
    });
  });

  applyCourseFilter();
}

const faqTabs = document.querySelectorAll("[data-faq-filter]");
const faqList = document.getElementById("faqList");

if (faqTabs.length && faqList) {
  const faqItems = faqList.querySelectorAll("details[data-faq-topic]");

  const applyFaqFilter = (filter) => {
    faqItems.forEach((item) => {
      const topic = item.dataset.faqTopic || "";
      const isVisible = filter === "all" || topic === filter;

      item.hidden = !isVisible;
      if (!isVisible) item.removeAttribute("open");
    });
  };

  faqTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.faqFilter || "all";

      faqTabs.forEach((button) => button.classList.remove("is-active"));
      tab.classList.add("is-active");

      applyFaqFilter(filter);
    });
  });

  applyFaqFilter("all");
}

const rotatingWord = document.getElementById("rotatingWord");

if (rotatingWord) {
  const words = ["Blender", "Modeling", "Rendering", "Animation", "Portfolio"];
  let wordIndex = 0;

  setInterval(() => {
    rotatingWord.classList.add("is-changing");

    setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.textContent = words[wordIndex];

      rotatingWord.classList.remove("is-changing");
      rotatingWord.style.animation = "none";

      requestAnimationFrame(() => {
        rotatingWord.style.animation = "";
      });
    }, 320);
  }, 1800);
}

const heroSections = document.querySelectorAll(".hero, .page-hero");

if (heroSections.length) {
  const updateParallax = () => {
    const scrollY = window.scrollY;

    heroSections.forEach((section) => {
      const speed = section.classList.contains("hero") ? 0.08 : 0.06;
      section.style.setProperty("--bg-shift", `${scrollY * speed}px`);
    });
  };

  updateParallax();
  window.addEventListener("scroll", updateParallax, { passive: true });
}