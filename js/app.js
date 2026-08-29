const intro = document.getElementById("intro-screen");
const skipBtn = document.getElementById("skipIntro");

const introSeen = localStorage.getItem("krishnaHondaIntro");

function hideIntro() {
  intro.style.opacity = "0";

  setTimeout(() => {
    intro.style.display = "none";
  }, 900);

  localStorage.setItem("krishnaHondaIntro", "true");
}

// Skip button
skipBtn.addEventListener("click", hideIntro);

// ESC shortcut
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideIntro();
});

// Auto-hide after 6 seconds
if (!introSeen) {
  setTimeout(hideIntro, 6000);
} else {
  intro.style.display = "none";
}

/* ===========================================  SCROLL REVEAL=========================================== */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{
    threshold:0.15
});

revealElements.forEach((element)=>{
    observer.observe(element);
});

// ================= OFFER COUNTDOWN =================

const offerEndDate = new Date("2026-09-30T23:59:59").getTime();

const countdown = () => {
    const now = new Date().getTime();
    const gap = offerEndDate - now;

    if (gap < 0) return;

    const days = Math.floor(gap / (1000 * 60 * 60 * 24));
    const hours = Math.floor((gap / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((gap / (1000 * 60)) % 60);
    const seconds = Math.floor((gap / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
};

setInterval(countdown, 1000);
countdown();

/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  },
  { passive: true }
);