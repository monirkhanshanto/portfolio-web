document.addEventListener("DOMContentLoaded", () => {
  // EmailJS Initialization
  emailjs.init({
    publicKey: "WWDWm_Ap48YM1AiGY",
  });

  // 1. Navbar Scroll Effect
  const navbar = document.querySelector(".mary");

  if (navbar) {
    const updateNavbar = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    };

    window.addEventListener("scroll", updateNavbar, {
      passive: true,
    });

    updateNavbar();
  }

  // 2. Typing Animation
  const typingText = document.querySelector(
    ".banner-content h4:nth-of-type(2)",
  );

  if (typingText) {
    const words = [
      "Creative Graphic Designer",
      "Book Cover Designer",
      "Visual Design Expert",
      "Professional Designer",
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      typingText.textContent = currentWord.substring(0, charIndex);

      if (!deleting) {
        charIndex++;

        if (charIndex > currentWord.length) {
          deleting = true;
          setTimeout(typeEffect, 1200);
          return;
        }
      } else {
        charIndex--;

        if (charIndex < 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          charIndex = 0;
        }
      }

      setTimeout(typeEffect, deleting ? 45 : 90);
    }

    typeEffect();
  }

  // 3. Scroll Reveal Animation
  const revealElements = document.querySelectorAll(
    ".about-me, .what, .book-cover, .resume, .summary > div, .footer > div",
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("active");
    });
  }

  // 4. Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        e.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // 5. Scroll Progress Bar
  const progressBar = document.createElement("div");

  progressBar.className = "scroll-progress";

  document.body.appendChild(progressBar);

  const updateScrollProgress = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    progressBar.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", updateScrollProgress, {
    passive: true,
  });

  updateScrollProgress();

  // 6. Back To Top Button
  const topButton = document.createElement("button");

  topButton.innerHTML = "↑";
  topButton.className = "back-to-top";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.type = "button";

  document.body.appendChild(topButton);

  const updateTopButton = () => {
    topButton.classList.toggle("show", window.scrollY > 400);
  };

  window.addEventListener("scroll", updateTopButton, {
    passive: true,
  });

  updateTopButton();

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // 7. Portfolio Card Hover Effect
  document.querySelectorAll(".book-cover").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("card-hover");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("card-hover");
    });
  });

  // 8. EmailJS Contact Form
  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    const submitButton = contactForm.querySelector('input[type="submit"]');

    const formStatus = document.getElementById("form-status");

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = contactForm.elements.from_name.value.trim();

      const email = contactForm.elements.from_email.value.trim();

      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (!window.emailjs) {
        formStatus.textContent =
          "Email service is unavailable. Please try again later.";

        formStatus.style.color = "red";
        return;
      }

      const originalText = submitButton ? submitButton.value : "Submit";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.value = "Sending...";
      }

      if (formStatus) {
        formStatus.textContent = "";
      }

      try {
        await emailjs.sendForm(
          "service_0r5j05h",
          "template_2v0gvvk",
          contactForm,
        );

        if (formStatus) {
          formStatus.textContent =
            "Thank you! Your message has been sent successfully.";

          formStatus.style.color = "green";
        }

        contactForm.reset();
      } catch (error) {
        console.error("EmailJS Error:", error);

        if (formStatus) {
          formStatus.textContent =
            "Message could not be sent. Please try again.";

          formStatus.style.color = "red";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.value = originalText;
        }
      }
    });
  }

  // 9. Button Click Animation
  document.querySelectorAll(".orange").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.add("clicked");

      setTimeout(() => {
        button.classList.remove("clicked");
      }, 250);
    });
  });

  // 10. Profile Image Animation
  const profileImage = document.querySelector(".banner-image img");

  if (profileImage) {
    profileImage.addEventListener("mouseenter", () => {
      profileImage.classList.add("image-hover");
    });

    profileImage.addEventListener("mouseleave", () => {
      profileImage.classList.remove("image-hover");
    });
  }
});
