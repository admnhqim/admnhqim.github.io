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
  // 1. Interactive Reflection Tabs inside each Project Card
  const tabButtons = document.querySelectorAll(".ref-tab");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const reflectionContainer = button.closest(".project-reflection");
      const targetId = button.getAttribute("data-target");

      if (!reflectionContainer || !targetId) return;

      reflectionContainer
        .querySelectorAll(".ref-tab")
        .forEach((btn) => btn.classList.remove("active"));

      reflectionContainer
        .querySelectorAll(".ref-panel")
        .forEach((panel) => panel.classList.remove("active"));

      button.classList.add("active");

      const targetPanel = reflectionContainer.querySelector(`#${targetId}`);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  // 2. Highlight Active Nav Link on Scroll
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
