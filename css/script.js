document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar Scroll Effect
  const navbar = document.querySelector(".mary");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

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

  revealElements.forEach((element) => observer.observe(element));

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

  window.addEventListener("scroll", () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    progressBar.style.width = progress + "%";
  });

  // 6. Back To Top Button
  const topButton = document.createElement("button");

  topButton.innerHTML = "↑";
  topButton.className = "back-to-top";
  topButton.setAttribute("aria-label", "Back to top");

  document.body.appendChild(topButton);

  window.addEventListener("scroll", () => {
    topButton.classList.toggle("show", window.scrollY > 400);
  });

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

  // 8. Contact Form Validation
  const contactForm = document.querySelector(".footer form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const message = contactForm
        .querySelector('[name="message"]')
        .value.trim();

      if (!name || !email || !message) {
        e.preventDefault();
        alert("Please fill in all fields.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        e.preventDefault();
        alert("Please enter a valid email address.");
        return;
      }

      alert("Thank you! Your message is ready to send.");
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
