const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const faqItems = document.querySelectorAll(".faq-item");

const mobileBreakpoint = window.matchMedia("(max-width: 860px)");

if (menuToggle && siteNav) {
  const firstNavLink = siteNav.querySelector("a");

  const setMenuState = (isOpen) => {
    siteNav.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );

    document.body.classList.toggle("nav-open", isOpen && mobileBreakpoint.matches);
  };

  const closeMenu = (restoreFocus = false) => {
    if (!siteNav.classList.contains("is-open")) {
      return;
    }

    setMenuState(false);

    if (restoreFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener("click", () => {
    const nextState = !siteNav.classList.contains("is-open");
    setMenuState(nextState);

    if (nextState && mobileBreakpoint.matches && firstNavLink) {
      firstNavLink.focus();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileBreakpoint.matches) {
        closeMenu();
      }
    });
  });

  const handleBreakpointChange = (event) => {
    if (!event.matches) {
      closeMenu();
      document.body.classList.remove("nav-open");
    }
  };

  if (typeof mobileBreakpoint.addEventListener === "function") {
    mobileBreakpoint.addEventListener("change", handleBreakpointChange);
  } else {
    mobileBreakpoint.addListener(handleBreakpointChange);
  }

  document.addEventListener("click", (event) => {
    if (
      mobileBreakpoint.matches &&
      siteNav.classList.contains("is-open") &&
      !siteNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMenu(true);
    }
  });
}

if (faqItems.length) {
  const faqButtons = [];

  const setFaqState = (item, isOpen) => {
    const button = item.querySelector(".faq-question");
    const panel = item.querySelector(".faq-answer");

    item.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    panel.setAttribute("aria-hidden", String(!isOpen));
  };

  faqItems.forEach((item, index) => {
    const button = item.querySelector(".faq-question");
    const panel = item.querySelector(".faq-answer");
    const buttonId = `faq-question-${index + 1}`;
    const panelId = `faq-answer-${index + 1}`;

    button.id = buttonId;
    button.setAttribute("aria-controls", panelId);

    panel.id = panelId;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", buttonId);

    setFaqState(item, index === 0);
    faqButtons.push(button);

    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      faqItems.forEach((faqItem) => {
        setFaqState(faqItem, false);
      });

      if (willOpen) {
        setFaqState(item, true);
      }
    });

    button.addEventListener("keydown", (event) => {
      const currentIndex = faqButtons.indexOf(button);

      if (event.key === "ArrowDown") {
        event.preventDefault();
        faqButtons[(currentIndex + 1) % faqButtons.length].focus();
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        faqButtons[(currentIndex - 1 + faqButtons.length) % faqButtons.length].focus();
      }

      if (event.key === "Home") {
        event.preventDefault();
        faqButtons[0].focus();
      }

      if (event.key === "End") {
        event.preventDefault();
        faqButtons[faqButtons.length - 1].focus();
      }
    });
  });
}
