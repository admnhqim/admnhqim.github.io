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
// 4. Interactive 16:10 Photo Slider
(function initPhotoCarousel() {
  const carousel = document.getElementById("photoCarousel");
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");
  const dotsContainer = document.getElementById("carouselDots");
  const counterEl = document.getElementById("sliderCounter");

  if (!carousel || !track) return;

  const slides = Array.from(track.querySelectorAll(".carousel-slide"));
  if (!slides.length) return;

  let currentIndex = 0;
  let touchStartX = 0;

  // Build pagination dots dynamically based on slide count
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = idx === 0 ? "carousel-dot active" : "carousel-dot";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    if (counterEl) {
      const currentStr = String(currentIndex + 1).padStart(2, "0");
      const totalStr = String(slides.length).padStart(2, "0");
      counterEl.textContent = `${currentStr} / ${totalStr}`;
    }
  }

  if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  // Touch swipe support for mobile/tablet
  carousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  carousel.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  goToSlide(0);
})();
