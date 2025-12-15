

let btn = document.getElementById("btn01");
let h1 = document.getElementById("h11");
let inp1 = document.getElementById("inp1");
let inp2 = document.getElementById("inp2"); 
let item1 = document.getElementById("item1");
let item2 = document.getElementById("item2");
let item3 = document.getElementById("item3");
let star = document.getElementById("star-1");



document.addEventListener("DOMContentLoaded", () => {
  // ===== Counters (5 sekund ichida tugashi) =====
  const counters = document.querySelectorAll(".number");
  const duration = 5000; // ms

  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let startTime = null;

    function animate(time) {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      counter.textContent = Math.floor(progress * target) + "+";

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        counter.textContent = target + "+";
      }
    }

    requestAnimationFrame(animate);
  });
  if (window.tsParticles) {
    tsParticles.load("network-bg", {
      particles: {
        number: { value: 120 },
        color: { value: "#4CAF50" },
        size: { value: 3 },
        move: { enable: true, speed: 1.2 },
        links: {
          enable: true,
          distance: 130,
          color: "#4CAF50",
          opacity: 0.4,
          width: 1
        }
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" }
        },
        modes: {
          grab: { distance: 200, links: { opacity: 1 } }
        }
      },
      background: { color: "transparent" }
    });
  } else {
    console.error("tsParticles topilmadi — CDN skripti to'g'ri yuklanganmi? (tsparticles.bundle.min.js)");
  }
});
btn.addEventListener("click", function() {
  if(inp1 .value === "" || inp2.value === "") {
    alert("Iltimos, barcha maydonlarni to'ldiring.");
  }else {
    alert("Rahmat, biz tez orada siz bilan bog'lanamiz!");
    inp1.value = "";
    inp2.value = "";
  }
});
item1.addEventListener("click", function() {
  alert("O'rtadagini hover qilingchi ! (  BU YERDA CHAT GPT  YO'Q , HAMMASI RUCHNOY 🔥 !)");
});
item2.addEventListener("click", function() {
  alert("NEGA BOSDING !? hover qil dediku !");
});
item3.addEventListener("click", function() {
  alert("O'rtadagini hover qilingchi ! (BU YERDA CHAT GPT  YO'Q , HAMMASI RUCHNOY 🔥 !)");
});


star.addEventListener("click", function() {
  alert("Joningiz sog' bo'lsin ! Sizni qo'llab quvvatlayman !");
  h1.textContent = "Rahmat aka , rahmat .";
});
