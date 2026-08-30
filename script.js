const birthdayConfig = {
  boyfriendName: "Pilyaa",
  // Change this to the birthday date/time. Example: "2026-08-20T00:00:00"
  birthdayDate: "2026-08-20T00:00:00",
  music: "birthday-song.mp3",
  heroMessage: "Today isn't just another day... it's the day my favorite person was born.",
  secretMessage: "You are one of the most special people in my life. Thank you for making ordinary days feel extraordinary. I hope you always remember how deeply loved you are. ❤️",
  loveLetter: `Happy Birthday, maze babuuu ❤️
Pilya,
Mala ek gosht manapasun sangaychi aahe... mala fakta tumchya sobat aaj nahi, tar pudhchya pratyek divshi rahaych aahe. ❤️
Tumhi majhya life madhle fakt ek special person nahi, tar to manus ahet jyanchyasobat mala majha pudhche sampurn life imagine karayla aavdte. Khup honestly sangaych tar, mala ek divas tumchya sobat lagn karun, tujhya sobat ek chhan life build karaychi aahe. Mala tumhala fakt boyfriend mhanun nahi, tar majha life partner mhanun baghaych aahe.
Aplya madhye kahi hi perfect nasel, aplyat bhandan hotil, misunderstandings yetil, pan tyachya nantar suddha mala tumcha haath dharun sagl fix karaych aahe. Mala tumhala sodun pudhe jaych nahi, mala tumchya sobat pudhe jaych aahe.
Manat ek chhoti si wish aahe ki tumhi pan majhyabaddal asaach vichar kart asel... ki kadhi tari majhyasobat settle vhaycha, majha haath kayamcha dharaycha. ❤️
Mala kadhi hi ekt sodu naka... kuthlyahi difficult moment madhye majha haath sodu nako. Mala promise nako, fakt itkach hava aahe ki kahi hi zal tari majhyakade parat yenar.
Karan kharach sangte...
Mala shevti majha ghar, majhi happiness, majha future... sagl tumchya sobatch pahijen aahe. ❤️
Happy Birthday, Ahooo...❤️`,

  finalMessage: `Pilyaa... ❤️

Mala life perfect nako....
fakt partner perfect pahije 
je tumhi ahet,
ani je ayushybhar
majhya sobat rahtil. ❤️
So today, I have one little question...`
};

const memories = [
  {image:"Us1.jpeg",caption:"Our First Memory ❤️",date:"A beautiful beginning"},
  {image:"Us2.jpeg",caption:"One of My Favorite Days",date:"Forever special"},
  {image:"Us3.jpeg",caption:"Just Us",date:"Our little world"},
  {image:"Us4.jpeg",caption:"Forever Remember This",date:"With love ❤️"}
];

const timeline = [
  ["The Day We Met","A simple day that quietly became the beginning of something incredibly special.","❤️"],
  ["Our First Conversation","The first little conversation that I still remember with a smile.","💬"],
  ["Our First Special Memory","One moment became a memory I never wanted to forget.","🌸"],
  ["Our Favorite Adventure","More laughter, more stories and another page in our little story.","✨"],
  ["The Moment I Realized","Somewhere along the way, you became one of the most important people in my life.","💗"],
  ["Today — Your Birthday","Today we celebrate you, the person who makes life a little brighter.","🎂"]
];

const reasons = [
  "Your smile ❤️","Your kindness","Your sense of humor","Your voice","Your hugs",
  "Your support","Your patience","Your craziness","The way you make me happy","Simply because you are YOU ❤️"
];

const quizQuestions = [
  {
    q: "Who fell first?",
    a: ["Me ❤️", "Pilya 😌", "Both of us", "It's a secret"],
    correct: 0
  },
  {
    q: "Who is more romantic?",
    a: ["Me", "Pilya ❤️", "Both of us", "Depends on the day"],
    correct: 0
  },
  {
    q: "Who says sorry first?",
    a: ["Me", "Pilya ❤️", "Neither", "Whoever is less stubborn"],
    correct: 0
  },
  {
    q: "Who knows the other better?",
    a: ["Me", "Pilya", "Both of us equally ❤️", "Still discovering"],
    correct: 2
  },
  {
    q: "What matters most in our relationship?",
    a: ["Our first meeting ❤️", "Our photos", "Every little memory", "Our future"],
    correct: 2
  }
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

window.addEventListener("load", () => {
    const audio = document.getElementById("audio");
    const loader = document.getElementById("loader");

    audio.volume = 0.8;

    // Try autoplay
    audio.play().catch(() => {
        console.log("Autoplay blocked. Click the screen to start music.");

        document.addEventListener("click", () => {
            audio.play().then(() => {
                console.log("❤️ Music started!");
            }).catch(error => {
                console.error("Music error:", error);
            });
        }, { once: true });
    });

    setTimeout(() => {
        loader.classList.add("hide");
    }, 2800);

    init();
});


function init(){
  $("#boyfriendName").textContent = birthdayConfig.boyfriendName;
  $("#heroMessage").textContent = birthdayConfig.heroMessage;
 
  buildGallery(); buildTimeline(); buildReasons(); initCountdown();
  initQuiz(); initGame(); initScrollReveal(); initParticles();
  setupNavigation();  setupEnvelope(); setupCake(); setupFinalSurprise(); setupLightbox();
  typeText($("#loveLetter"), birthdayConfig.loveLetter, 12);
  setupHeartTrail();
}

function buildGallery(){
  const g=$("#gallery");
  memories.forEach((m,i)=>{
    const card=document.createElement("article"); card.className="memory-card reveal";
    card.innerHTML=`<img src="${m.image}" alt="${m.caption}" onerror="this.style.background='linear-gradient(135deg,#311027,#16101d)';this.removeAttribute('src')"><div class="memory-meta"><h3>${m.caption}</h3><span>${m.date}</span></div>`;
    card.addEventListener("click",()=>openLightbox(i)); g.appendChild(card);
  });
}
function buildTimeline(){
  $("#timeline").innerHTML=timeline.map((t,i)=>`<article class="timeline-item reveal"><div class="timeline-card"><div>${t[2]}</div><h3>${t[0]}</h3><p>${t[1]}</p></div></article>`).join("");
}
function buildReasons(){
  $("#reasonsGrid").innerHTML=reasons.map(r=>`<div class="reason reveal">♡ ${r}</div>`).join("");
}
function setupNavigation(){
  $$(".nav-links a").forEach(a=>a.addEventListener("click",()=>$(".nav-links").classList.remove("open")));
  $(".menu-btn").addEventListener("click",()=>$(".nav-links").classList.toggle("open"));
  $$("[data-scroll]").forEach(b=>b.addEventListener("click",()=>document.querySelector(b.dataset.scroll)?.scrollIntoView({behavior:"smooth"})));
}

function initCountdown() {
  const start = new Date("2026-06-25T00:00:00").getTime();

  function tick() {
    let d = Date.now() - start;

    if (d < 0) {
      d = 0;
    }

    const days = Math.floor(d / 86400000);
    d %= 86400000;

    const hours = Math.floor(d / 3600000);
    d %= 3600000;

    const mins = Math.floor(d / 60000);
    d %= 60000;

    const secs = Math.floor(d / 1000);

    $("#days").textContent = String(days).padStart(2, "0");
    $("#hours").textContent = String(hours).padStart(2, "0");
    $("#minutes").textContent = String(mins).padStart(2, "0");
    $("#seconds").textContent = String(secs).padStart(2, "0");

    $("#countdownMessage").textContent =
      "Every moment since 25 June 2026 ❤️";
  }

  tick();
  setInterval(tick, 1000);
}

function typeText(el,text,speed=25){
  el.textContent="";let i=0;
  const timer=setInterval(()=>{el.textContent+=text[i++]||"";if(i>text.length)clearInterval(timer)},speed);
}
function setupEnvelope(){
  $("#openLetterBtn").addEventListener("click",()=>{
    const env=$("#envelope");
    env.classList.toggle("open");
    if(env.classList.contains("open")){
      typeText($("#secretMessage"),birthdayConfig.secretMessage,25);confetti(100);heartsBurst(18);
      $("#openLetterBtn").textContent="My Heart Is Open ❤️";
    }
  });
}
function setupCake(){
  $("#wishBtn").addEventListener("click",()=>{
    $(".cake-area").classList.add("blown");$("#wishMessage").textContent="Wish granted! ❤️";
    confetti(130);startFireworks(3000);heartsBurst(25);showToast("Make a beautiful wish ✨");
  });
}

let gameDeck=[],first=null,second=null,lock=false,moves=0,pairs=0;
function initGame(){
  $("#restartGame").addEventListener("click",resetGame);resetGame();
}
function resetGame(){
  gameDeck=["❤️","🌸","✨","💗","💗","✨","🌸","❤️"].sort(()=>Math.random()-.5);
  first=second=null;lock=false;moves=0;pairs=0;updateGame();
  $("#gameResult").textContent="";
  $("#memoryGame").innerHTML=gameDeck.map((v,i)=>`<button class="game-card" data-index="${i}" aria-label="Hidden card">${v}</button>`).join("");
  $$("#memoryGame .game-card").forEach(c=>c.addEventListener("click",()=>flipCard(c)));
}
function flipCard(card){
  if(lock||card.classList.contains("flipped")||card.classList.contains("matched"))return;
  card.classList.add("flipped");
  if(!first){first=card;return}
  second=card;moves++;lock=true;
  const match=first.textContent===second.textContent;
  setTimeout(()=>{
    if(match){first.classList.add("matched");second.classList.add("matched");pairs++;if(pairs===4){$("#gameResult").textContent="❤️❤️❤️";confetti(120);heartsBurst(20)}}
    else{first.classList.remove("flipped");second.classList.remove("flipped")}
    first=second=null;lock=false;updateGame();
  },700);
}
function updateGame(){$("#moves").textContent=moves;$("#pairs").textContent=pairs}

let quizIndex=0,quizScore=0,selected=false;
function initQuiz(){renderQuiz();$("#nextQuiz").addEventListener("click",nextQuiz)}
function renderQuiz(){
  const q=quizQuestions[quizIndex];selected=false;$("#nextQuiz").disabled=true;
  $("#quizProgress").textContent=`Question ${quizIndex+1} of ${quizQuestions.length}`;
  $("#quizProgressBar").style.width=`${((quizIndex+1)/quizQuestions.length)*100}%`;
  $("#quizQuestion").textContent=q.q;
  $("#quizAnswers").innerHTML=q.a.map((a,i)=>`<button class="quiz-answer" data-answer="${i}">${a}</button>`).join("");
  $$(".quiz-answer").forEach(b=>b.addEventListener("click",()=>chooseAnswer(b)));
  $("#quizResult").textContent="";
  $("#nextQuiz").textContent=quizIndex===quizQuestions.length-1?"See My Result ❤️":"Next Question";
}
function chooseAnswer(btn){
  if(selected)return;selected=true;
  const q=quizQuestions[quizIndex],choice=+btn.dataset.answer;
  if(choice===q.correct){btn.classList.add("correct");quizScore++}else{btn.classList.add("wrong");$$(".quiz-answer")[q.correct].classList.add("correct")}
  $("#nextQuiz").disabled=false;
}
function nextQuiz(){
  if(!selected)return;
  if(quizIndex<quizQuestions.length-1){quizIndex++;renderQuiz()}
  else{
    let msg=quizScore>=4?"Ohhh Excellent! ❤️":quizScore>=2?"Pretty good! Our memories are safe with you. 💕":"Looks like we need more adventures together! 😄❤️";
    $("#quizResult").textContent=`${quizScore}/${quizQuestions.length} — ${msg}`;
    $("#nextQuiz").disabled=true;
  }
}
function initScrollReveal(){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
  $$(".reveal").forEach(el=>io.observe(el));
}
function setupLightbox(){
  $("#closeLightbox").onclick=closeLightbox;$("#prevPhoto").onclick=()=>changePhoto(-1);$("#nextPhoto").onclick=()=>changePhoto(1);
  $("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox()});
  document.addEventListener("keydown",e=>{
    if(!$("#lightbox").classList.contains("open"))return;
    if(e.key==="Escape")closeLightbox();if(e.key==="ArrowLeft")changePhoto(-1);if(e.key==="ArrowRight")changePhoto(1);
  });
}
let photoIndex=0;
function openLightbox(i){photoIndex=i;updateLightbox();$("#lightbox").classList.add("open");$("#lightbox").setAttribute("aria-hidden","false")}
function closeLightbox(){$("#lightbox").classList.remove("open");$("#lightbox").setAttribute("aria-hidden","true")}
function changePhoto(dir){photoIndex=(photoIndex+dir+memories.length)%memories.length;updateLightbox()}
function updateLightbox(){const m=memories[photoIndex];$("#lightboxImg").src=m.image;$("#lightboxImg").alt=m.caption;$("#lightboxCaption").textContent=m.caption;$("#lightboxDate").textContent=m.date}
function setupFinalSurprise(){

  // Open final surprise
  $("#finalBtn").addEventListener("click", () => {

    $("#finalOverlay").classList.add("open");

    // Reset proposal screen
    $("#proposalButtons").classList.remove("show");

    $("#proposalQuestion").textContent =
      "Will you be mine forever? 💍❤️";

    $("#yesBtn").textContent =
      "YES, ALWAYS ❤️";

    $("#yesBtn").disabled = false;

    // Type emotional message
    typeText(
      $("#finalText"),
      birthdayConfig.finalMessage,
      32
    );

    // Effects
    confetti(220);
    heartsBurst(45);
    startFireworks(9000);

    // Show buttons after message
    setTimeout(() => {
      $("#proposalButtons").classList.add("show");
    }, 6500);

  });


  // YES ❤️
  $("#yesBtn").addEventListener("click", () => {

    $("#proposalQuestion").textContent =
      "You just made my heart the happiest. ❤️💍";

    $("#yesBtn").textContent =
      "Forever & Always ❤️";

    $("#yesBtn").disabled = true;

    confetti(350);
    heartsBurst(80);
    startFireworks(12000);

  });


  // Back to landing page
  $("#backHomeBtn").addEventListener("click", () => {

    $("#finalOverlay").classList.remove("open");

    $("#proposalButtons").classList.remove("show");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}
function confetti(count=100){
  const colors=["#ff4f91","#ffb3cd","#a85cff","#fff","#ffd36e"];
  for(let i=0;i<count;i++){
    const el=document.createElement("i");el.style.position="fixed";el.style.left=Math.random()*100+"vw";el.style.top="-15px";
    el.style.width=(5+Math.random()*6)+"px";el.style.height=(8+Math.random()*9)+"px";el.style.background=colors[Math.floor(Math.random()*colors.length)];
    el.style.zIndex=1100;el.style.pointerEvents="none";el.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(el);
    const dur=1600+Math.random()*2200;
    el.animate([{transform:"translateY(0) rotate(0)",opacity:1},{transform:`translate(${(Math.random()-.5)*180}px,${innerHeight+80}px) rotate(${720+Math.random()*720}deg)`,opacity:.1}],{duration:dur,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>el.remove();
  }
}
function heartsBurst(count=20){
  for(let i=0;i<count;i++){
    const h=document.createElement("div");h.className="float-heart";h.textContent=["♥","♡","❤","💗"][Math.floor(Math.random()*4)];
    h.style.left=(20+Math.random()*60)+"vw";h.style.top=(45+Math.random()*25)+"vh";h.style.fontSize=(14+Math.random()*25)+"px";
    document.body.appendChild(h);setTimeout(()=>h.remove(),1100);
  }
}
function showToast(text){const t=$("#toast");t.textContent=text;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2500)}
function setupHeartTrail(){
  if(matchMedia("(pointer:coarse)").matches)return;
  let last=0;
  document.addEventListener("mousemove",e=>{
    if(Date.now()-last<60)return;last=Date.now();
    const h=document.createElement("span");h.className="float-heart";h.textContent="♥";h.style.left=e.clientX+"px";h.style.top=e.clientY+"px";
    document.body.appendChild(h);setTimeout(()=>h.remove(),1000);
  });
}

function initParticles(){
  const c=$("#particleCanvas"),ctx=c.getContext("2d");let w,h,particles=[];
  function resize(){w=c.width=innerWidth*devicePixelRatio;h=c.height=innerHeight*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);w=innerWidth;h=innerHeight}
  resize();addEventListener("resize",()=>{particles=[];resize()});
  for(let i=0;i<80;i++)particles.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.7+.3,v:Math.random()*.25+.05,a:Math.random()*Math.PI*2});
  function draw(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    particles.forEach(p=>{p.y-=p.v;p.x+=Math.sin(p.a+=.01)*.12;if(p.y<0)p.y=innerHeight;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(255,140,190,.45)";ctx.fill()});
    requestAnimationFrame(draw);
  }draw();
}

let fwAnimation;
function startFireworks(duration=6000){
  const c=$("#fireworks"),ctx=c.getContext("2d");c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  const sparks=[],rockets=[];
  function launch(){rockets.push({x:Math.random()*innerWidth,y:innerHeight,v:-(8+Math.random()*5),tx:Math.random()*innerWidth,ty:100+Math.random()*innerHeight*.45})}
  function explode(x,y){
    for(let i=0;i<65;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*5;sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:60+Math.random()*30})}
  }
  const start=Date.now();
  function loop(){
    ctx.fillStyle="rgba(3,2,4,.22)";ctx.fillRect(0,0,innerWidth,innerHeight);
    if(Date.now()-start<duration&&Math.random()<.08)launch();
    rockets.forEach((r,i)=>{r.y+=r.v;r.v+=.08;if(r.y<r.ty){explode(r.x,r.y);rockets.splice(i,1)}ctx.fillStyle="#fff";ctx.fillRect(r.x,r.y,2,6)});
    sparks.forEach((s,i)=>{s.x+=s.vx;s.y+=s.vy;s.vy+=.045;s.life--;ctx.globalAlpha=Math.max(0,s.life/90);ctx.fillStyle="#ff76a9";ctx.fillRect(s.x,s.y,3,3);if(s.life<=0)sparks.splice(i,1)});
    ctx.globalAlpha=1;fwAnimation=requestAnimationFrame(loop);
    if(Date.now()-start>duration+2500){cancelAnimationFrame(fwAnimation);ctx.clearRect(0,0,innerWidth,innerHeight)}
  }loop();
}
