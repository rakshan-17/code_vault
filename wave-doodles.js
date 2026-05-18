/* ══════════════════════════════════════════════════
   WAVY MOUNTAIN TECH MARQUEE (WisprFlow-style)
   Two rows of tech logos riding sinusoidal wave paths
══════════════════════════════════════════════════ */
(function(){
  const TECHS=[
    {name:'Python', svg:'<svg viewBox="0 0 256 255" xmlns="http://www.w3.org/2000/svg"><path d="M126.9 0C62.2 0 66.2 27.3 66.2 27.3l.1 28.3h61.8v8.5H41.5S0 59.2 0 124.5s37.5 63 37.5 63h22.4v-30.3s-1.2-37.5 36.9-37.5h63.6s35.7.6 35.7-34.5V36.4S201.5 0 126.9 0zm-35.4 20.6c6.4 0 11.5 5.1 11.5 11.5s-5.1 11.5-11.5 11.5S80 38.5 80 32.1s5.1-11.5 11.5-11.5z" fill="#387EB8"/><path d="M129.1 254.8c64.7 0 60.7-27.3 60.7-27.3l-.1-28.3h-61.8v-8.5h86.6s41.5 5 41.5-60.3-37.5-63-37.5-63h-22.4v30.3s1.2 37.5-36.9 37.5H95.6s-35.7-.6-35.7 34.5v58.6s-5.4 36.5 69.2 36.5zm35.4-20.6c-6.4 0-11.5-5.1-11.5-11.5s5.1-11.5 11.5-11.5 11.5 5.1 11.5 11.5-5.1 11.5-11.5 11.5z" fill="#FFE052"/></svg>'},
    {name:'React', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="8" fill="#61DAFB"/><g stroke="#61DAFB" stroke-width="3" fill="none"><ellipse cx="50" cy="50" rx="44" ry="17"/><ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(120 50 50)"/></g></svg>'},
    {name:'PyTorch', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 5 L50 40 M50 40 Q72 40 72 62 Q72 84 50 84 Q28 84 28 62 Q28 40 50 40" stroke="#EE4C2C" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="62" cy="28" r="5" fill="#EE4C2C"/></svg>'},
    {name:'TensorFlow', svg:'<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 2 L2 10 L2 22 L16 30 L30 22 L30 10 Z" fill="none" stroke="#FF6F00" stroke-width="2"/><path d="M16 8 L16 24 M10 12 L22 12 M10 20 L22 20" stroke="#FF6F00" stroke-width="2.5" stroke-linecap="round"/></svg>'},
    {name:'Next.js', svg:'<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg"><circle cx="90" cy="90" r="80" fill="#000"/><path d="M149 154.2 L69.5 50H50V130h15.1V69.5l67.5 91.5a83.2 83.2 0 0016.4-6.8z" fill="white"/><path d="M115 50h15v80h-15z" fill="white"/></svg>'},
    {name:'Node.js', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 5L5 31v38l45 26 45-26V31z" fill="#339933"/><circle cx="50" cy="50" r="16" fill="white"/></svg>'},
    {name:'HuggingFace', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="42" fill="#FFD21E"/><circle cx="35" cy="42" r="7" fill="#1A1814"/><circle cx="65" cy="42" r="7" fill="#1A1814"/><path d="M32 62 Q50 76 68 62" stroke="#1A1814" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'},
    {name:'LangChain', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="38" width="30" height="24" rx="12" fill="none" stroke="#1C4532" stroke-width="5"/><rect x="62" y="38" width="30" height="24" rx="12" fill="none" stroke="#1C4532" stroke-width="5"/><path d="M38 50 L62 50" stroke="#1C4532" stroke-width="5" stroke-linecap="round"/></svg>'},
    {name:'OpenCV', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="30" r="18" fill="none" stroke="#5C3EE8" stroke-width="5"/><circle cx="25" cy="72" r="18" fill="none" stroke="#00A1F1" stroke-width="5"/><circle cx="75" cy="72" r="18" fill="none" stroke="#E8433A" stroke-width="5"/></svg>'},
    {name:'Docker', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="38" width="12" height="11" rx="1.5" fill="#2496ED"/><rect x="25" y="38" width="12" height="11" rx="1.5" fill="#2496ED"/><rect x="40" y="38" width="12" height="11" rx="1.5" fill="#2496ED"/><rect x="40" y="24" width="12" height="11" rx="1.5" fill="#2496ED"/><rect x="25" y="24" width="12" height="11" rx="1.5" fill="#2496ED"/><rect x="55" y="38" width="12" height="11" rx="1.5" fill="#2496ED"/></svg>'},
    {name:'MongoDB', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 8 Q68 30 68 52 Q68 74 50 92 Q32 74 32 52 Q32 30 50 8Z" fill="#13AA52"/><path d="M50 8 L50 92" stroke="#B8F4CB" stroke-width="4" stroke-linecap="round"/></svg>'},
    {name:'FastAPI', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="#009688"/><path d="M45 26 L30 52 L47 52 L35 74 L70 44 L52 44 L65 26 Z" fill="white"/></svg>'},
    {name:'Scikit', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 10 Q80 10 85 40 Q90 70 65 80 Q40 90 20 70 Q0 50 15 28 Q30 6 50 10Z" fill="#F89939"/><path d="M38 50 Q50 30 62 50 Q50 70 38 50Z" fill="white"/></svg>'},
    {name:'Pandas', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="10" width="16" height="45" rx="8" fill="#150458"/><rect x="56" y="10" width="16" height="45" rx="8" fill="#E70488"/><rect x="28" y="62" width="16" height="28" rx="8" fill="#150458"/><rect x="56" y="62" width="16" height="28" rx="8" fill="#E70488"/></svg>'},
    {name:'XGBoost', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" rx="8" fill="#1A6EAD"/><path d="M25 35 L50 65 M75 35 L50 65" stroke="white" stroke-width="7" stroke-linecap="round"/><path d="M25 65 L50 35 M75 65 L50 35" stroke="white" stroke-width="7" stroke-linecap="round" opacity=".5"/></svg>'},
    {name:'CUDA', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="35" width="90" height="30" rx="6" fill="#76B900"/><rect x="18" y="28" width="14" height="44" rx="4" fill="#76B900"/><rect x="36" y="24" width="14" height="52" rx="4" fill="#76B900"/><rect x="54" y="28" width="14" height="44" rx="4" fill="#76B900"/><rect x="72" y="32" width="14" height="36" rx="4" fill="#76B900"/></svg>'},
    {name:'Arduino', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="28" width="84" height="44" rx="10" fill="none" stroke="#00979C" stroke-width="5"/><path d="M28 50 L44 50 M56 50 L72 50" stroke="#00979C" stroke-width="5" stroke-linecap="round"/></svg>'},
    {name:'OpenAI', svg:'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 15 Q70 15 80 32 Q95 28 95 48 Q95 65 82 72 Q85 90 68 92 Q62 100 50 100 Q38 100 32 92 Q15 90 18 72 Q5 65 5 48 Q5 28 20 32 Q30 15 50 15Z" fill="none" stroke="#1A1814" stroke-width="4"/></svg>'},
  ];

  const row1=document.getElementById('waveRow1');
  const row2=document.getElementById('waveRow2');
  if(!row1||!row2)return;

  // Split techs into two groups for two rows
  const half=Math.ceil(TECHS.length/2);
  const group1=TECHS.slice(0,half);
  const group2=TECHS.slice(half);

  // Sinusoidal Y positioning - each item rides a wave
  function buildWaveRow(container, techs, amplitude, phaseOffset, yBase){
    const items=[...techs,...techs,...techs,...techs]; // quadruple for seamless loop
    const itemWidth=110; // approx width per item
    items.forEach((t,i)=>{
      const el=document.createElement('div');
      el.className='wave-item';
      el.innerHTML=`<div class="wave-icon">${t.svg}</div><div class="wave-name">${t.name}</div>`;
      // Calculate sinusoidal Y offset - creates mountain/valley wave
      const waveY = Math.sin((i / techs.length) * Math.PI * 2 + phaseOffset) * amplitude;
      el.style.transform=`translateY(${yBase + waveY}px)`;
      el.dataset.waveIndex=i;
      el.dataset.waveLen=techs.length;
      el.dataset.amplitude=amplitude;
      el.dataset.phase=phaseOffset;
      el.dataset.yBase=yBase;
      if(typeof addCurHover==='function') addCurHover(el);
      container.appendChild(el);
    });
  }

  buildWaveRow(row1, group1, 55, 0, 30);      // Row 1: amplitude 55px, top
  buildWaveRow(row2, group2, 50, Math.PI, 190); // Row 2: amplitude 50px, bottom, offset phase

  // Animate wave positions on scroll for parallax feel
  let ticking=false;
  function updateWavePositions(){
    document.querySelectorAll('.wave-item').forEach(el=>{
      const i=parseInt(el.dataset.waveIndex);
      const len=parseInt(el.dataset.waveLen);
      const amp=parseFloat(el.dataset.amplitude);
      const phase=parseFloat(el.dataset.phase);
      const yBase=parseFloat(el.dataset.yBase);
      const time=Date.now()/2000;
      const waveY=Math.sin((i/len)*Math.PI*2 + phase + time*0.3)*amp;
      el.style.transform=`translateY(${yBase+waveY}px)`;
    });
    requestAnimationFrame(updateWavePositions);
  }
  updateWavePositions();
})();


/* ══════════════════════════════════════════════════
   GEN-Z INTERACTIVE DOODLE BACKGROUND
   Floating punky doodles: laptop, headphones, coffee,
   lightning, code brackets, stars, gamepad, rocket
══════════════════════════════════════════════════ */
(function(){
  const canvas=document.getElementById('doodleCanvas');
  if(!canvas)return;

  const DOODLES=[
    // Laptop
    {x:'8%',y:'15%',size:70,anim:'doodle-float1',color:'rgba(74,124,89,0.12)',
     svg:'<svg viewBox="0 0 80 60" stroke-width="2"><rect x="12" y="5" width="56" height="36" rx="4"/><path d="M5 41 L75 41 L80 52 Q80 55 77 55 L3 55 Q0 55 0 52 Z"/><line x1="30" y1="48" x2="50" y2="48"/></svg>'},
    // Headphones
    {x:'88%',y:'22%',size:55,anim:'doodle-float2',color:'rgba(196,113,42,0.14)',
     svg:'<svg viewBox="0 0 60 60" stroke-width="2.5"><path d="M12 35 Q12 12 30 12 Q48 12 48 35"/><rect x="6" y="32" width="10" height="18" rx="5"/><rect x="44" y="32" width="10" height="18" rx="5"/></svg>'},
    // Coffee cup
    {x:'5%',y:'55%',size:50,anim:'doodle-float3',color:'rgba(74,124,89,0.1)',
     svg:'<svg viewBox="0 0 50 60" stroke-width="2"><rect x="8" y="18" width="28" height="35" rx="4"/><path d="M36 24 Q46 24 46 34 Q46 44 36 44"/><path d="M16 8 Q18 2 20 8" stroke-width="2"/><path d="M22 6 Q24 0 26 6" stroke-width="2"/></svg>'},
    // Lightning bolt
    {x:'92%',y:'50%',size:60,anim:'doodle-float4',color:'rgba(255,189,46,0.15)',
     svg:'<svg viewBox="0 0 40 70" stroke-width="2.5"><path d="M24 2 L8 30 L18 30 L14 68 L34 34 L22 34 Z"/></svg>'},
    // Code brackets { }
    {x:'15%',y:'80%',size:55,anim:'doodle-float5',color:'rgba(74,124,89,0.11)',
     svg:'<svg viewBox="0 0 60 50" stroke-width="2.5"><path d="M18 5 L10 5 Q4 5 4 12 L4 22 Q4 25 2 25 Q4 25 4 28 L4 38 Q4 45 10 45 L18 45"/><path d="M42 5 L50 5 Q56 5 56 12 L56 22 Q56 25 58 25 Q56 25 56 28 L56 38 Q56 45 50 45 L42 45"/></svg>'},
    // Star / sparkle
    {x:'82%',y:'75%',size:45,anim:'doodle-spin',color:'rgba(196,113,42,0.12)',
     svg:'<svg viewBox="0 0 50 50" stroke-width="2"><path d="M25 2 L29 18 L46 14 L34 25 L46 36 L29 32 L25 48 L21 32 L4 36 L16 25 L4 14 L21 18 Z"/></svg>'},
    // Gamepad
    {x:'75%',y:'12%',size:58,anim:'doodle-float3',color:'rgba(86,156,214,0.12)',
     svg:'<svg viewBox="0 0 70 45" stroke-width="2"><path d="M15 10 Q15 5 25 5 L45 5 Q55 5 55 10 L60 32 Q62 40 55 40 L48 40 L42 32 L28 32 L22 40 L15 40 Q8 40 10 32 Z"/><circle cx="24" cy="18" r="3"/><circle cx="46" cy="18" r="3"/><line x1="20" y1="25" x2="28" y2="25"/><line x1="24" y1="21" x2="24" y2="29"/></svg>'},
    // Rocket
    {x:'50%',y:'6%',size:48,anim:'doodle-float1',color:'rgba(74,124,89,0.09)',
     svg:'<svg viewBox="0 0 40 70" stroke-width="2"><path d="M20 2 Q30 15 30 35 L25 50 L15 50 L10 35 Q10 15 20 2Z"/><path d="M10 35 Q4 40 6 50 L15 45"/><path d="M30 35 Q36 40 34 50 L25 45"/><circle cx="20" cy="28" r="4"/><path d="M15 50 L17 60 L20 55 L23 60 L25 50"/></svg>'},
    // Pencil
    {x:'30%',y:'88%',size:52,anim:'doodle-float2',color:'rgba(196,113,42,0.1)',
     svg:'<svg viewBox="0 0 50 50" stroke-width="2"><path d="M38 4 L46 12 L16 42 L4 46 L8 34 Z"/><line x1="32" y1="10" x2="40" y2="18"/></svg>'},
    // WiFi signal
    {x:'60%',y:'82%',size:42,anim:'doodle-float4',color:'rgba(86,156,214,0.11)',
     svg:'<svg viewBox="0 0 50 40" stroke-width="2.5"><path d="M8 14 Q25 0 42 14" fill="none"/><path d="M14 22 Q25 12 36 22" fill="none"/><path d="M20 30 Q25 24 30 30" fill="none"/><circle cx="25" cy="35" r="2.5" fill="currentColor" stroke="none"/></svg>'},
    // Bulb
    {x:'42%',y:'70%',size:44,anim:'doodle-float5',color:'rgba(255,189,46,0.1)',
     svg:'<svg viewBox="0 0 40 55" stroke-width="2"><path d="M20 4 Q32 4 32 18 Q32 28 24 32 L24 40 L16 40 L16 32 Q8 28 8 18 Q8 4 20 4Z"/><line x1="16" y1="44" x2="24" y2="44"/><line x1="16" y1="48" x2="24" y2="48"/><path d="M14 6 Q8 2 6 8" stroke-width="1.5"/><path d="M26 6 Q32 2 34 8" stroke-width="1.5"/></svg>'},
  ];

  // Create doodle elements
  const doodleEls=[];
  DOODLES.forEach((d,i)=>{
    const el=document.createElement('div');
    el.className=`doodle ${d.anim}`;
    el.style.cssText=`left:${d.x};top:${d.y};width:${d.size}px;height:${d.size}px;color:${d.color};`;
    el.innerHTML=d.svg;
    el.dataset.parallax=(0.02+Math.random()*0.03).toFixed(4);
    el.dataset.origX=parseFloat(d.x);
    el.dataset.origY=parseFloat(d.y);
    canvas.appendChild(el);
    doodleEls.push(el);
    // Stagger fade-in
    setTimeout(()=>el.classList.add('visible'), 800+i*200);
  });

  // Mouse parallax - doodles react subtly to mouse movement
  let mouseX=0, mouseY=0;
  document.addEventListener('mousemove',e=>{
    mouseX=(e.clientX/window.innerWidth - 0.5)*2;
    mouseY=(e.clientY/window.innerHeight - 0.5)*2;
  });

  function parallaxLoop(){
    doodleEls.forEach(el=>{
      const p=parseFloat(el.dataset.parallax);
      const offsetX=mouseX*p*80;
      const offsetY=mouseY*p*60;
      // Apply parallax as additional translation
      el.style.marginLeft=offsetX+'px';
      el.style.marginTop=offsetY+'px';
    });
    requestAnimationFrame(parallaxLoop);
  }
  parallaxLoop();
})();
