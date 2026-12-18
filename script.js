
/* =========================================
   BSLS — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const revealItems = document.querySelectorAll(".reveal");
  const faqButtons = document.querySelectorAll(".faq-question");
  const year = document.querySelector("#current-year");


  /* =====================================
     01. CURRENT YEAR
  ====================================== */

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* =====================================
     02. HEADER ON SCROLL
  ====================================== */

  const updateHeader = () => {

    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );

  };

  updateHeader();

  window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
  );


  /* =====================================
     03. MOBILE NAVIGATION
  ====================================== */

  const closeMenu = () => {

    if (!menuToggle || !nav) return;

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation"
    );

    nav.classList.remove("is-open");

    document.body.classList.remove("menu-open");

  };


  if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
      );

      nav.classList.toggle("is-open", !isOpen);

      document.body.classList.toggle(
        "menu-open",
        !isOpen
      );

    });


    // Close after selecting a section

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });


    // Close with Escape

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });


    // Close when returning to desktop

    window.addEventListener("resize", () => {

      if (window.innerWidth > 700) {
        closeMenu();
      }

    });

  }


  /* =====================================
     04. SCROLL REVEAL
  ====================================== */

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }

    );


    revealItems.forEach(item => {

      revealObserver.observe(item);

    });

  } else {

    revealItems.forEach(item => {

      item.classList.add("is-visible");

    });

  }


  /* =====================================
     05. FAQ ACCORDION
     Only one answer open at a time.
  ====================================== */

  faqButtons.forEach(button => {

    button.addEventListener("click", () => {

      const wasOpen =
        button.getAttribute("aria-expanded") === "true";

      const answer = button
        .closest(".faq-item")
        .querySelector(".faq-answer");


      // Close all answers

      faqButtons.forEach(otherButton => {

        otherButton.setAttribute(
          "aria-expanded",
          "false"
        );

        const otherAnswer = otherButton
          .closest(".faq-item")
          .querySelector(".faq-answer");

        otherAnswer.hidden = true;

      });


      // Open selected answer

      if (!wasOpen) {

        button.setAttribute(
          "aria-expanded",
          "true"
        );

        answer.hidden = false;

      }

    });

  });


  /* =====================================
     06. ACTIVE NAVIGATION
     Highlights the current section.
  ====================================== */

  const sections = [
    ...document.querySelectorAll(
      "main section[id], main article[id]"
    )
  ];


  if (
    "IntersectionObserver" in window &&
    sections.length
  ) {

    const sectionObserver = new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const currentId = entry.target.id;

          navLinks.forEach(link => {

            const isCurrent =
              link.getAttribute("href") === `#${currentId}`;

            link.classList.toggle(
              "active",
              isCurrent
            );

          });

        });

      },

      {
        rootMargin: "-35% 0px -55% 0px"
      }

    );


    sections.forEach(section => {

      sectionObserver.observe(section);

    });

  }


  /* =====================================
     07. EVENT LINKS
  ====================================== */

  // Event destination is still awaiting confirmation.
  // Replace href="#events" with the official URL
  // when BSLS confirms the event destination.

});
