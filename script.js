
// ======================================
// VINITHA K S - PORTFOLIO JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const currentYear = document.getElementById("currentYear");
  const profilePhoto = document.getElementById("profilePhoto");

  // Automatically update copyright year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Profile picture error handling
  if (profilePhoto) {

    profilePhoto.addEventListener("error", () => {

      profilePhoto.alt = "Profile photo could not be loaded";

      console.error(
        "Photo not found. Check assets/DSC05442.jpg"
      );

    });

  }

  // Mobile navigation menu
  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("is-open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );

    });

    // Close menu after selecting a section
    mainNav.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("is-open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.setAttribute(
          "aria-label",
          "Open menu"
        );

      });

    });

    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {

        mainNav.classList.remove("is-open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.setAttribute(
          "aria-label",
          "Open menu"
        );

      }

    });

  }

  // Scroll reveal animation
  const revealElements = document.querySelectorAll(
    ".highlight-card, " +
    ".skill-card, " +
    ".project-card, " +
    ".internship-card, " +
    ".education-item, " +
    ".certification-item, " +
    ".personal-card, " +
    ".career-roles div"
  );

  // Check browser support
  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observerInstance.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {

      element.classList.add("reveal");

      observer.observe(element);

    });

  } else {

    // Show content if browser lacks observer support
    revealElements.forEach((element) => {

      element.classList.add("visible");

    });

  }

});
