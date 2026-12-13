// Navbar background scroll effect & smooth interactions
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
  } else {
    header.style.boxShadow = 'none';
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // 1. Project Switcher (01 vs 02)
  const switchButtons = document.querySelectorAll(".proj-switch-btn");
  const consoles = document.querySelectorAll(".project-console");

  switchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-project");

      switchButtons.forEach((b) => b.classList.remove("active"));
      consoles.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      const targetConsole = document.getElementById(targetId);
      if (targetConsole) {
        targetConsole.classList.add("active");
      }
    });
  });

  // 2. Interactive Reflection Accordion Drawers
  const accTriggers = document.querySelectorAll(".acc-trigger");

  accTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".acc-item");
      if (item) {
        item.classList.toggle("open");
      }
    });
  });

  // 3. Highlight Active Nav Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  if (sections.length && navLinks.length) {
    const updateActiveNav = () => {
      const scrollPos = window.scrollY + 140;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active-nav",
              link.getAttribute("href") === `#${id}`
            );
          });
        }
      });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }
});
