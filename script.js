// ==============================
// ONCOSALUD – script.js
// ==============================

// WhatsApp number
var WA_NUMBER = "59171004412";

// 9 services with pre-filled WhatsApp messages
var SERVICES = {
  1: "Hola, estoy interesado/a en *Atención Oncológica Especializada* de Oncosalud. ¿Podrían darme más información?",
  2: "Hola, me interesa conocer más sobre las *Especialidades Médicas* disponibles en Oncosalud. ¿Pueden ayudarme?",
  3: "Hola, quisiera información sobre el *Laboratorio Clínico* de Oncosalud. ¿Cuáles son los análisis disponibles?",
  4: "Hola, necesito información sobre *Anatomía Patológica e Inmunohistoquímica* en Oncosalud.",
  5: "Hola, me interesa el servicio de *Consultorio Externo y Servicios Ambulatorios* de Oncosalud. ¿Cómo puedo acceder?",
  6: "Hola, quisiera información sobre *Hospitalización e Internación* en Oncosalud. ¿Qué opciones tienen disponibles?",
  7: "Hola, necesito información sobre *Quirófanos y Cirugías Oncológicas* en Oncosalud.",
  8: "Hola, me gustaría *Agendar una Cita* en Oncosalud. ¿Qué disponibilidad tienen?",
  9: "Hola, me gustaría *Hablar con un Asesor* de Oncosalud para resolver algunas dudas."
};

function contactWhatsApp(serviceNumber) {
  var message = SERVICES[serviceNumber] || "Hola, quiero más información sobre Oncosalud.";
  var encodedMsg = encodeURIComponent(message);
  var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodedMsg;
  window.open(url, "_blank");
  addRippleEffect(serviceNumber);
}

function addRippleEffect(num) {
  var card = document.getElementById("svc" + num);
  if (!card) return;
  card.style.transform = "scale(0.97)";
  setTimeout(function () { card.style.transform = ""; }, 200);
}

// ── Navbar scroll shadow ──
window.addEventListener("scroll", function () {
  var nav = document.getElementById("navbar");
  if (window.scrollY > 30) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// ── Hamburger menu ──
var hamburger = document.getElementById("hamburger");
var mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", function () {
  mobileMenu.classList.toggle("open");
});

function closeMobile() {
  mobileMenu.classList.remove("open");
}

// ── Animated stat counters ──
function animateCounters() {
  var counters = document.querySelectorAll(".stat-number");
  counters.forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ── Intersection Observer for stats ──
var statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

var statsBanner = document.querySelector(".stats-banner");
if (statsBanner) statsObserver.observe(statsBanner);

// ── Scroll-reveal for service cards ──
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".service-card, .feature-card, .red-card").forEach(function (el) {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity .5s ease, transform .5s ease";
  revealObserver.observe(el);
});

// ── Floating WA show after scroll ──
var floatingWa = document.getElementById("floatingWa");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    floatingWa.style.opacity = "1";
    floatingWa.style.transform = "scale(1)";
  } else {
    floatingWa.style.opacity = "0";
    floatingWa.style.transform = "scale(0.8)";
  }
});
// Initial state
floatingWa.style.opacity = "0";
floatingWa.style.transform = "scale(0.8)";
floatingWa.style.transition = "opacity .3s, transform .3s";

// ── Save logo locally from user image ──
// (The logo is supplied by the user as a file stored alongside index.html)
// If the file is named differently, adjust below:
var heroLogo = document.querySelector(".hero-logo");
var navLogo  = document.querySelector(".nav-logo");
var footerLogo = document.querySelector(".footer-logo");

// Try multiple possible filenames
var logoCandidates = ["oncosalud_logo.png", "logo.png", "Logo.png", "oncosalud.png"];
function tryLogo(candidates, el, idx) {
  if (!el || idx >= candidates.length) return;
  var img = new Image();
  img.onload = function () { el.src = candidates[idx]; el.style.display = ""; };
  img.onerror = function () { tryLogo(candidates, el, idx + 1); };
  img.src = candidates[idx];
}
