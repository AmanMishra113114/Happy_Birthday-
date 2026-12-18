const screens = [...document.querySelectorAll(".screen")];
function showScreen(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
function confetti(count=100){const layer=document.getElementById("confetti-layer");const colors=["#ff629c","#ffbd59","#8c70e8","#69cfc1","#ff8875","#b9a3ff"];for(let i=0;i<count;i++){const p=document.createElement("i");p.className="confetti-piece";p.style.left=Math.random()*100+"vw";p.style.background=colors[Math.floor(Math.random()*colors.length)];p.style.animationDuration=(2.5+Math.random()*3)+"s";p.style.animationDelay=(Math.random()*.8)+"s";p.style.transform=`rotate(${Math.random()*360}deg)`;layer.appendChild(p);setTimeout(()=>p.remove(),6500);}}
document.getElementById("open-surprise").addEventListener("click",()=>{showScreen("birthday");confetti(90);});
document.getElementById("show-message").addEventListener("click",()=>showScreen("message"));
document.getElementById("to-gallery").addEventListener("click",()=>showScreen("gallery"));
document.getElementById("to-gift").addEventListener("click",()=>showScreen("gift"));
document.getElementById("to-final").addEventListener("click",()=>{showScreen("final");confetti(140);});
document.getElementById("replay").addEventListener("click",()=>{showScreen("welcome");document.getElementById("flame").classList.remove("out");document.getElementById("gift-reveal").classList.remove("show");document.getElementById("unwrap").classList.remove("open");document.getElementById("gift-hint").textContent="Tap to open your gift";});
function makeWish(){document.getElementById("flame").classList.add("out");confetti(55);document.querySelector(".cake-hint").textContent="Wish made! May it come true 💖";}
document.getElementById("blow-candle").addEventListener("click",makeWish);
document.querySelector(".candle").addEventListener("click",makeWish);
document.getElementById("unwrap").addEventListener("click",()=>{const gift=document.getElementById("unwrap");gift.classList.add("open");document.getElementById("gift-reveal").classList.add("show");document.getElementById("gift-hint").textContent="Surprise! 💝";confetti(65);});

// Photo gallery: selected images are previewed locally and are not uploaded anywhere.
document.getElementById("photo-upload").addEventListener("change",e=>{const grid=document.getElementById("gallery-grid");const files=[...e.target.files];if(files.length){grid.innerHTML="";}files.forEach(file=>{if(!file.type.startsWith("image/"))return;const url=URL.createObjectURL(file);const tile=document.createElement("div");tile.className="photo-tile";const img=document.createElement("img");img.src=url;img.alt=file.name;const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label","Remove photo");remove.addEventListener("click",()=>{URL.revokeObjectURL(url);tile.remove();if(!grid.children.length)grid.innerHTML='<div class="memory-placeholder peach"><span>✿</span><p>Good times</p></div><div class="memory-placeholder lilac"><span>☁</span><p>Big smiles</p></div><div class="memory-placeholder yellow"><span>♡</span><p>Best memories</p></div>';});tile.append(img,remove);grid.append(tile);});e.target.value="";});

// A small original Web Audio melody; no external music file or copyrighted song is used.
let audioCtx=null, musicTimer=null, musicOn=false, noteIndex=0;
const melody=[523.25,659.25,783.99,659.25,698.46,783.99,880,783.99,659.25,587.33,523.25,587.33,659.25,523.25];
function playNote(){if(!audioCtx||!musicOn)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type="sine";osc.frequency.value=melody[noteIndex%melody.length];gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.075,audioCtx.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.32);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.34);noteIndex++;}
function toggleMusic(){const btn=document.getElementById("music-toggle");if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")audioCtx.resume();musicOn=!musicOn;if(musicOn){playNote();musicTimer=setInterval(playNote,380);btn.innerHTML="♫ <span>Pause music</span>";}else{clearInterval(musicTimer);btn.innerHTML="♫ <span>Play music</span>";}}
document.getElementById("music-toggle").addEventListener("click",toggleMusic);
