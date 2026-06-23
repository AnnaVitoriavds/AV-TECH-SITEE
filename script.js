document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".mobile-menu");
  const menuLinks = document.querySelectorAll(".mobile-menu a");

  function abrirMenu() {
    if (!menu || !btn) return;

    menu.classList.add("open");
    btn.textContent = "×";
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  function fecharMenu() {
    if (!menu || !btn) return;

    menu.classList.remove("open");
    btn.textContent = "☰";
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  function alternarMenu() {
    if (!menu) return;

    if (menu.classList.contains("open")) {
      fecharMenu();
    } else {
      abrirMenu();
    }
  }

  if (btn && menu) {
    btn.setAttribute("aria-label", "Abrir menu");
    btn.setAttribute("aria-expanded", "false");

    btn.addEventListener("click", alternarMenu);

    menuLinks.forEach(link => {
      link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        fecharMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) {
        fecharMenu();
      }
    });
  }

  const elementosReveal = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    elementosReveal.forEach(elemento => {
      observer.observe(elemento);
    });
  } else {
    elementosReveal.forEach(elemento => {
      elemento.classList.add("show");
    });
  }

  const cards = document.querySelectorAll(".card, .dashboard, .ai-panel, .contact-panel, .portfolio-preview");

  cards.forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

  whatsappLinks.forEach(link => {
    link.addEventListener("click", () => {
      link.classList.add("clicked");

      setTimeout(() => {
        link.classList.remove("clicked");
      }, 300);
    });
  });
});