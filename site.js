
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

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
    });

    document.querySelector("#year").textContent = new Date().getFullYear();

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
  