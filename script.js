
document.addEventListener("DOMContentLoaded", () => {
  const audioEl = document.getElementById("bg-music");
  const curtains = document.querySelectorAll(".curtain");
  // Create burst layer
  const burstLayer = document.createElement("div");
  burstLayer.className = "burst-layer";
  document.body.appendChild(burstLayer);

  // Trigger celebratory pink & gold burst (only at entrance)
  function entranceBurst(){
    const symbols = ["💖","💗","🌸","🌷","✨","💞","💝"];
    const count = 60;
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    for(let i=0;i<count;i++){
      const el = document.createElement("div");
      el.className = "burst-item";
      el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
      const left = Math.random()*vw;
      el.style.left = left + "px";
      el.style.bottom = (Math.random()*20 - 10) + "px";
      // Staggered timings & sizes
      el.style.animationDelay = (Math.random()*0.9) + "s";
      el.style.fontSize = (14 + Math.random()*18) + "px";
      // slight horizontal drift
      el.style.transform = `translateX(${(Math.random()*40-20)}px)`;
      burstLayer.appendChild(el);
      // cleanup
      setTimeout(()=> el.remove(), 3200);
    }
  }

  const petalsRoot = document.querySelector(".petals");

  // Petals
  for (let i = 0; i < 36; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random()*100 + "vw";
    petal.style.animationDuration = (8 + Math.random()*6) + "s";
    petal.style.animationDelay = (Math.random()*4) + "s";
    petalsRoot.appendChild(petal);
  }

  // Open curtains
  setTimeout(() => curtains.forEach(c => c.classList.add("open")); entranceBurst(), 300);

  // Try autoplay, fade in if allowed
  function fadeInAudio(el, target=1.0, step=0.04, interval=150){
    el.volume = 0.0;
    const t = setInterval(() => {
      try {
        el.volume = Math.min(target, el.volume + step);
        if (el.volume >= target - 1e-3) clearInterval(t);
      } catch(e){ clearInterval(t); }
    }, interval);
  }

  function playAudio(){
    const playPromise = audioEl.play();
    if(playPromise !== undefined){
      playPromise.then(() => fadeInAudio(audioEl)).catch(() => {
        // if blocked, wait for first user interaction
        ["click","touchstart","keydown"].forEach(evt => {
          window.addEventListener(evt, function oncePlay(){
            audioEl.play(); fadeInAudio(audioEl);
            window.removeEventListener(evt, oncePlay);
          });
        });
      });
    }
  }
  playAudio();

  // Countdown
  const target = new Date("2025-11-08T13:00:00+08:00").getTime();
  const elD = document.querySelector(".cd-days");
  const elH = document.querySelector(".cd-hours");
  const elM = document.querySelector(".cd-mins");
  const elS = document.querySelector(".cd-secs");
  function tick(){
    const now = Date.now();
    let diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000*60*60*24));
    diff -= d*(1000*60*60*24);
    const h = Math.floor(diff / (1000*60*60));
    diff -= h*(1000*60*60);
    const m = Math.floor(diff / (1000*60));
    diff -= m*(1000*60);
    const s = Math.floor(diff / 1000);
    if(elD) elD.textContent = String(d).padStart(2,"0");
    if(elH) elH.textContent = String(h).padStart(2,"0");
    if(elM) elM.textContent = String(m).padStart(2,"0");
    if(elS) elS.textContent = String(s).padStart(2,"0");
  }
  tick(); setInterval(tick, 1000);
});
