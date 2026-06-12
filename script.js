/* =====================================================
   ARVIND JAISAL — PORTFOLIO WEBSITE JAVASCRIPT
   FIREBASE REALTIME DATABASE + EMAILJS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ================= EMAILJS INIT ================= */
  emailjs.init({
    publicKey: "gmoTcDWuk1WWjhlC-",
  });

  /* ================= FIREBASE CONFIG ================= */
  const firebaseConfig = {
    apiKey: "AIzaSyAnZNVtdj84rVuEUdg_ec4Uqn908nXHiDg",
    authDomain: "arvind-jaisal.firebaseapp.com",
    databaseURL: "https://arvind-jaisal-default-rtdb.firebaseio.com",
    projectId: "arvind-jaisal",
    storageBucket: "arvind-jaisal.firebasestorage.app",
    messagingSenderId: "1066779350329",
    appId: "1:1066779350329:web:7410192ae56f822314c4e8",
    measurementId: "G-TPERH32G4K"
  };

  firebase.initializeApp(firebaseConfig);
  const database = firebase.database();

  /* ================= STICKY HEADER ================= */
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }, { passive: true });

  /* ================= MOBILE MENU ================= */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      hamburger.classList.toggle("open");
    });

    navLinks.addEventListener("click", (e) => {
      if (e.target.classList.contains("nav-link")) {
        navLinks.classList.remove("open");
        hamburger.classList.remove("open");
      }
    });
  }

  /* ================= CONTACT FORM ================= */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const submitBtn = document.getElementById("submitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
      }

      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      const formData = {
        name: name,
        email: email,
        subject: subject,
        message: message,
        timestamp: Date.now()
      };

      // 1. Firebase Realtime Database me save
      database.ref("contacts").push(formData)
        .then(() => {
          // 2. Gmail par EmailJS se send
          return emailjs.send("service_oms9w9w", "template_5gfwkcn", {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
          });
        })
        .then(() => {
          submitBtn.textContent = "Send Message";
          submitBtn.disabled = false;

          if (formSuccess) {
            formSuccess.classList.add("visible");
            setTimeout(() => formSuccess.classList.remove("visible"), 5000);
          }

          contactForm.reset();
          alert("Message Firebase aur Gmail dono me send ho gaya ✅");
        })
        .catch((error) => {
          console.error("Error:", error);
          submitBtn.textContent = "Send Message";
          submitBtn.disabled = false;
          alert("Something went wrong. Console check karo.");
        });
    });
  }

  /* ================= SCROLL TO TOP ================= */
  const scrollTopBtn = document.getElementById("scrollTop");

  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) scrollTopBtn.classList.add("visible");
      else scrollTopBtn.classList.remove("visible");
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ================= SMOOTH SCROLL ================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth"
        });
      }
    });
  });

  /* ================= FOOTER YEAR ================= */
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

});