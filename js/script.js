
// =================================
// NOIRÉ COFFEE
// JavaScript Interactions
// =================================


// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});


// 2. CLOSE MENU AFTER CLICKING LINK

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// 3. AUTO UPDATE FOOTER YEAR

const yearElement = document.querySelector("#year");

yearElement.textContent = new Date().getFullYear();


// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".story-grid, .section-heading, .menu-card, .experience-content, .contact-content, .contact-details"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});


// 5. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", (event) => {
  const clickedInsideMenu = nav.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
