// Mobile menu toggle
document.getElementById("hamburger").addEventListener("click", function () {
  this.classList.toggle("active");
  document.getElementById("nav-menu").classList.toggle("show");
});

// Smooth scrolling and active link update
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetSection = document.querySelector(this.getAttribute("href"));
    const headerOffset = document.querySelector("header").offsetHeight;
    const elementPosition = targetSection.offsetTop;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    // Update active link
    document
      .querySelectorAll(".nav-link")
      .forEach((lnk) => lnk.classList.remove("active"));
    this.classList.add("active");

    // Close mobile menu
    if (window.innerWidth <= 768) {
      document.getElementById("hamburger").classList.remove("active");
      document.getElementById("nav-menu").classList.remove("show");
    }
  });
});

// Update active link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  const scrollPosition = window.pageYOffset + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + section.id) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// Form submission
document
  .getElementById("contact-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const form = e.target;
    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (response.ok) {
        alert("Thank you for your message! We will get back to you soon.");
        form.reset();
      } else {
        alert("Error: " + (result.message || "Something went wrong."));
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  });

// Intersection Observer for fade-in animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll("section:not(#home)").forEach((section) => {
  section.style.opacity = 0;
  section.style.transform = "translateY(30px)";
  observer.observe(section);
});
