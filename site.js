
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
      menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      });

      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("open")) {
          navLinks.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
          menuButton.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
          navLinks.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
        }
      });
    }

    const carousel = document.querySelector(".hero-carousel");
    if (carousel) {
      const carouselTrack = document.querySelector(".carousel-track");
      const slides = Array.from(document.querySelectorAll(".carousel-slide"));
      const dots = Array.from(document.querySelectorAll(".carousel-dot"));
      const carouselStatus = document.querySelector(".carousel-status");
      let activeSlide = 0;
      let carouselTimer;

      function showSlide(index) {
        activeSlide = (index + slides.length) % slides.length;
        carouselTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
        slides.forEach((slide, slideIndex) => {
          slide.setAttribute("aria-hidden", String(slideIndex !== activeSlide));
          slide.querySelectorAll("a, button").forEach((control) => {
            control.tabIndex = slideIndex === activeSlide ? 0 : -1;
          });
        });
        dots.forEach((dot, dotIndex) => {
          dot.setAttribute("aria-current", String(dotIndex === activeSlide));
        });
        carouselStatus.textContent = `Slide ${activeSlide + 1} of ${slides.length}`;
      }

      document.querySelector(".carousel-prev").addEventListener("click", () => showSlide(activeSlide - 1));
      document.querySelector(".carousel-next").addEventListener("click", () => showSlide(activeSlide + 1));
      dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));
      carousel.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") showSlide(activeSlide - 1);
        if (event.key === "ArrowRight") showSlide(activeSlide + 1);
      });

      function startCarouselTimer() {
        window.clearInterval(carouselTimer);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 7000);
        }
      }

      carousel.addEventListener("mouseenter", () => window.clearInterval(carouselTimer));
      carousel.addEventListener("mouseleave", startCarouselTimer);
      carousel.addEventListener("focusin", () => window.clearInterval(carouselTimer));
      carousel.addEventListener("focusout", (event) => {
        if (!carousel.contains(event.relatedTarget)) startCarouselTimer();
      });
      showSlide(0);
      startCarouselTimer();
    }

    document.querySelectorAll(".text-size").forEach((button) => {
      button.addEventListener("click", () => {
        document.body.style.zoom = button.dataset.zoom;
        document.querySelectorAll(".text-size").forEach((control) => {
          control.setAttribute("aria-pressed", String(control === button));
        });
      });

      const savedTheme = localStorage.getItem("abhivyakti-theme");
      const preferredTheme = savedTheme === "dark" ? "dark" : "light";
      document.body.dataset.theme = preferredTheme;

      function updateThemeControls(theme) {
        document.querySelectorAll(".theme-toggle").forEach((button) => {
          const isDark = theme === "dark";
          button.setAttribute("aria-pressed", String(isDark));
          button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
          const icon = button.querySelector(".theme-icon");
          const text = button.querySelector(".theme-text");
          if (icon) icon.textContent = isDark ? "☀" : "◐";
          if (text) text.textContent = isDark ? "Dark" : "Light";
        });
      }

      updateThemeControls(preferredTheme);

      document.querySelectorAll(".theme-toggle").forEach((button) => {
        button.addEventListener("click", () => {
          const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
          document.body.dataset.theme = nextTheme;
          localStorage.setItem("abhivyakti-theme", nextTheme);
          updateThemeControls(nextTheme);
        });
      });
    });

    const year = document.querySelector("#year");
    if (year) year.textContent = new Date().getFullYear();

    document.querySelectorAll(".page-hero, .detail-cta, .join").forEach((hero) => {
      if (hero.querySelector(".hero-letters")) return;

      const letters = ["अ","आ","इ","ई","उ","क","ख","ग","च","छ","ज","ट","ठ","ड","त","थ","द","ध","न","प","फ","ब","भ","म","य","र","ल","व","श","स","A","V","K","T","W","&"];
      const layer = document.createElement("div");
      layer.className = "hero-letters";
      layer.setAttribute("aria-hidden", "true");

      for (let index = 0; index < 42; index++) {
        const letter = document.createElement("span");
        const gridColumns = 7;
        const gridRows = 6;
        const column = index % gridColumns;
        const row = Math.floor(index / gridColumns);
        const baseLeft = (column + 0.5) * (100 / gridColumns);
        const baseTop = (row + 0.5) * (100 / gridRows);
        const left = Math.max(1, Math.min(96, baseLeft + (Math.random() * 9 - 4.5)));
        const top = Math.max(2, Math.min(92, baseTop + (Math.random() * 10 - 5)));

        letter.className = "floating-letter";
        letter.textContent = letters[index % letters.length];
        letter.style.setProperty("--left", `${left}%`);
        letter.style.setProperty("--top", `${top}%`);
        letter.style.setProperty("--size", `${42 + Math.round(Math.random() * 42)}px`);
        letter.style.setProperty("--duration", `${8 + Math.round(Math.random() * 10)}s`);
        letter.style.setProperty("--delay", `${-(Math.random() * 12)}s`);
        letter.style.setProperty("--rotate", `${Math.round(Math.random() * 24 - 12)}deg`);
        letter.style.setProperty("--move-x", `${Math.round(Math.random() * 70 - 35)}px`);
        letter.style.setProperty("--move-y", `${Math.round(Math.random() * 70 - 35)}px`);
        letter.style.setProperty("--move-x2", `${Math.round(Math.random() * 90 - 45)}px`);
        letter.style.setProperty("--move-y2", `${Math.round(Math.random() * 90 - 45)}px`);
        layer.appendChild(letter);
      }

      hero.prepend(layer);
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    } else {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
    }
  
