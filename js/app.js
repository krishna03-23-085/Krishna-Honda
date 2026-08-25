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