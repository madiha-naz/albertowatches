const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  const closeMenu = (restoreFocus = false) => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    if (restoreFocus) menuToggle.focus();
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1000) closeMenu();
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealItems.length > 0) {
  document.documentElement.classList.add("motion-ready");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item) => revealObserver.observe(item));
  }
}

const serviceForm = document.querySelector("#serviceForm");
const formFeedback = document.querySelector("#formFeedback");

if (serviceForm && formFeedback) {
  serviceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!serviceForm.reportValidity()) return;

    formFeedback.textContent = "This demo does not send or store your details. Please contact our team to submit your request.";
    formFeedback.hidden = false;
  });
}

const contactForm = document.querySelector("#contactForm");
const contactFeedback = document.querySelector("#contactFeedback");

if (contactForm && contactFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    contactFeedback.textContent = "This demo does not send or store your message. Please use the phone or email details on this page to contact our team.";
    contactFeedback.hidden = false;
  });
}

const productFilters = document.querySelectorAll("[data-product-filter]");
const productCards = document.querySelectorAll(".product-card[data-category]");
const productCount = document.querySelector("#product-count");

if (productFilters.length > 0 && productCards.length > 0 && productCount) {
  productFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selectedCategory = filter.dataset.productFilter;
      let visibleCount = 0;

      productFilters.forEach((button) => {
        const isSelected = button === filter;
        button.classList.toggle("is-active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });

      productCards.forEach((card) => {
        const isVisible = selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      const watchLabel = visibleCount === 1 ? "watch" : "watches";
      productCount.textContent = `Showing ${visibleCount} ${watchLabel}`;
    });
  });
}

