// ==========================================
// 1. CONSTANTS & DATA
// ==========================================
const ORANGE = 0xFF5C00;
const TOTAL_Z = -1800;
const SCENES = {
  s1: { start: 0,    end: 0.14 },
  s2: { start: 0.14, end: 0.34 },
  s3: { start: 0.34, end: 0.56 },
  s4: { start: 0.56, end: 0.74 },
  s5: { start: 0.74, end: 0.88 },
  s6: { start: 0.88, end: 1.00 },
};

const PROJECTS = [
  { genre:'Cyber Security', title:'NETWORK INTRUSION DETECTION',
    desc:'Real-time threat analysis using LSTM. 98% accuracy on KDD Cup dataset. Live inference via FastAPI.',
    tags:['Python','TensorFlow','LSTM','FastAPI'],
    wa:'https://wa.me/917338955336' },
  { genre:'LLM & GenAI', title:'LEGAL RAG ASSISTANT',
    desc:'RAG chatbot over 100k+ legal documents. Sub-second queries with hallucination guards.',
    tags:['LangChain','Pinecone','OpenAI','RAG'],
    wa:'https://wa.me/917338955336' },
  { genre:'Computer Vision', title:'FACIAL EMOTION RECOGNITION',
    desc:'7-class emotion detection at 30fps via webcam. Deployed with WebRTC streaming.',
    tags:['PyTorch','OpenCV','CNN','WebRTC'],
    wa:'https://wa.me/917338955336' },
  { genre:'AI & ML', title:'PREDICTIVE HEALTHCARE UI',
    desc:'Diabetes prediction with XGBoost + SHAP explainability. Full doctor dashboard.',
    tags:['XGBoost','SHAP','React','Scikit-Learn'],
    wa:'https://wa.me/917338955336' },
  { genre:'Full Stack', title:'E-COMMERCE MICROSERVICES',
    desc:'Marketplace with JWT, Redis, Stripe, admin dashboard. Handles 10k concurrent users.',
    tags:['Next.js','Node.js','MongoDB','Redis'],
    wa:'https://wa.me/917338955336' },
  { genre:'Deep Learning', title:'NEURAL STYLE TRANSFER ENGINE',
    desc:'VGG-19 style transfer GPU-accelerated via CUDA. 4K image in under 3 seconds.',
    tags:['PyTorch','VGG-19','CUDA','React'],
    wa:'https://wa.me/917338955336' },
];

// ==========================================
// 2. SCROLL DRIVER
// ==========================================
let scrollProgress = 0;   // 0 to 1, raw
let smoothProgress = 0;   // lerped
let scrollVelocity = 0;
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  scrollProgress = window.scrollY / maxScroll;
  if (isNaN(scrollProgress)) scrollProgress = 0;
  scrollVelocity = window.scrollY - lastScroll;
  lastScroll = window.scrollY;
  document.getElementById('progressFill').style.height = 
    (scrollProgress * 100) + '%';
  updateSceneDots(scrollProgress);
});

function lerp(a, b, t) { return a + (b - a) * t; }
function invlerp(a, b, v) { return Math.max(0, Math.min(1, (v-a)/(b-a))); }

function updateSceneDots(p) {
  const dots = document.querySelectorAll('.sdot');
  const keys = Object.keys(SCENES);
  dots.forEach((dot, i) => {
    const s = SCENES[keys[i]];
    if (s) {
      dot.classList.toggle('active', p >= s.start && p < s.end);
    }
  });
}

// ==========================================
// 3. THREE.JS SETUP
// ==========================================
const canvas = document.getElementById('threeCanvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xFAFAF8, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 
  window.innerWidth/window.innerHeight, 0.1, 2000);
camera.position.z = 0;

const ambientLight = new THREE.AmbientLight(0xFAFAF8, 0.6);
scene.add(ambientLight);
const orangeLight = new THREE.PointLight(ORANGE, 3, 400);
scene.add(orangeLight);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 4. PARTICLE SYSTEM
// ==========================================
const numParticles = window.innerWidth < 768 ? 80 : 300;
const particlesGeo = new THREE.BufferGeometry();
const posArray = new Float32Array(numParticles * 3);

for(let i = 0; i < numParticles * 3; i+=3) {
  // x: random -150 to 150
  posArray[i] = (Math.random() - 0.5) * 300;
  // y: random -100 to 100
  posArray[i+1] = (Math.random() - 0.5) * 200;
  // z: random -100 to -1800
  posArray[i+2] = -100 - Math.random() * 1700;
}

particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({
  size: 1.8,
  color: ORANGE,
  transparent: true,
  opacity: 0.6
});
const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
scene.add(particlesMesh);

function updateParticles() {
  const positions = particlesMesh.geometry.attributes.position.array;
  const baseSpeed = 0.4 + Math.abs(scrollVelocity) * 0.08;
  
  for(let i = 0; i < numParticles * 3; i+=3) {
    positions[i+2] += baseSpeed;
    if (positions[i+2] > camera.position.z + 10) {
      // reset to z = -1800 + random(-50,50) relative to camera
      positions[i+2] = camera.position.z - 1800 + (Math.random() - 0.5) * 100;
    }
  }
  particlesMesh.geometry.attributes.position.needsUpdate = true;
}

// ==========================================
// 5. SCENE 1 & CURSOR
// ==========================================
// Scene 1 animation
gsap.from('.flyword', {
  y: '110%', duration: 1.1, stagger: 0.12,
  ease: 'power4.out', delay: 0.3
});
gsap.from('#s1-sub', { opacity:0, y:20, duration:0.9, delay:0.9 });
gsap.from('#s1-cta', { opacity:0, y:20, duration:0.9, delay:1.1 });

document.getElementById('s1-cta').addEventListener('click', () => {
  window.open('https://wa.me/917338955336', '_blank');
});

// Cursor
const dot = document.getElementById('curDot');
const ring = document.getElementById('curRing');
const aura = document.getElementById('curAura');
let mx=0,my=0,rx=0,ry=0,ax=0,ay=0;

document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
});
document.addEventListener('click', e => {
  // spawn 12 burst particles in orange
  for(let i=0;i<12;i++) {
    const p = document.createElement('div');
    p.className = 'burst';
    const angle = (i/12)*Math.PI*2;
    const dist = 30 + Math.random()*50;
    const size = 3 + Math.random()*5;
    const dur = 0.4 + Math.random()*0.35;
    p.style.cssText = 
      `left:${e.clientX}px;top:${e.clientY}px;
       width:${size}px;height:${size}px;
       background:#FF5C00;
       --bx:${Math.cos(angle)*dist}px;
       --by:${Math.sin(angle)*dist}px;
       animation-duration:${dur}s`;
    document.body.appendChild(p);
    setTimeout(()=>p.remove(), (dur+0.1)*1000);
  }
});
document.querySelectorAll('button,a,.ccard').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
  el.addEventListener('mousedown',()=>document.body.classList.add('clicking'));
  el.addEventListener('mouseup',()=>document.body.classList.remove('clicking'));
});

// ==========================================
// 6. RAF LOOP (main loop)
// ==========================================
function tick() {
  requestAnimationFrame(tick);
  smoothProgress = lerp(smoothProgress, scrollProgress, 0.06);
  
  // Camera moves through world
  const targetZ = smoothProgress * TOTAL_Z;
  camera.position.z = lerp(camera.position.z, targetZ, typeof globalCameraLerp !== 'undefined' ? globalCameraLerp : 0.08);
  orangeLight.position.copy(camera.position);
  
  // Cursor ring lag
  rx = lerp(rx, mx, 0.12); ry = lerp(ry, my, 0.12);
  ax = lerp(ax, mx, 0.06); ay = lerp(ay, my, 0.06);
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  aura.style.left=ax+'px'; aura.style.top=ay+'px';

  // Update particles
  updateParticles();

  // Scene 1 visibility
  const s1El = document.getElementById('s1');
  if (s1El) {
    s1El.style.opacity = (1 - invlerp(0.10, 0.14, smoothProgress)).toFixed(3);
    s1El.style.pointerEvents = smoothProgress < 0.14 ? 'auto' : 'none';
  }

  const p = smoothProgress;
  // S2
  if(typeof updateScene2 === 'function') updateScene2(p);
  // S3  
  if(typeof updateScene3 === 'function') updateScene3(p);
  // S4
  if(typeof updateScene4 === 'function') updateScene4(p);
  // S5
  if(typeof updateScene5 === 'function') updateScene5(p);
  // S6
  if(typeof updateScene6 === 'function') updateScene6(p);

  if (typeof labelRenderer !== 'undefined') {
    labelRenderer.render(scene, camera);
  }

  renderer.render(scene, camera);
}

// ==========================================
// PART 2 CODE BELOW
// ==========================================
const isMobile = window.innerWidth < 768;
let globalCameraLerp = isMobile ? 0.1 : 0.08;

// ==========================================
// SCENE 2 — DOMAIN FAN
// ==========================================
const s2Cards = [];
const s2Texts = ['BCA', 'MCA', 'B.Sc', 'M.Sc', 'B.Tech', 'M.Tech', 'Ph.D', 'Diploma'];

s2Texts.forEach((text, i) => {
  const canvas = document.createElement('canvas');
  canvas.width = 240; canvas.height = 340;
  const ctx = canvas.getContext('2d');
  
  ctx.fillStyle = '#FAFAF8';
  ctx.fillRect(0, 0, 240, 340);
  
  ctx.fillStyle = '#FF5C00';
  ctx.fillRect(0, 0, 240, 15);
  
  ctx.strokeStyle = 'rgba(255,92,0,0.15)';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 240, 340);

  ctx.fillStyle = '#0F0F0D';
  ctx.font = '50px "Bebas Neue"';
  ctx.textAlign = 'center';
  ctx.fillText(text, 120, 160);

  ctx.fillStyle = '#7A7A72';
  ctx.font = '14px "IBM Plex Mono"';
  ctx.textAlign = 'center';
  ctx.fillText('DOMAIN TRACK', 120, 210);

  const texture = new THREE.CanvasTexture(canvas);
  const geo = new THREE.PlaneGeometry(120, 170); 
  const mat = new THREE.MeshStandardMaterial({ map: texture, transparent: true });
  const mesh = new THREE.Mesh(geo, mat);
  
  const t = i / 7; 
  mesh.userData.targetX = -700 + t * 1400;
  const nx = (t - 0.5) * 2;
  mesh.userData.targetY = -(nx * nx) * 60;
  mesh.userData.targetZ = -350;
  mesh.userData.startZ = -800;
  
  mesh.rotation.y = -nx * 0.3;
  mesh.position.set(mesh.userData.targetX, mesh.userData.targetY, mesh.userData.startZ);
  
  scene.add(mesh);
  s2Cards.push(mesh);
});

function updateScene2(p) {
  const s2El = document.getElementById('s2');
  if (s2El) {
    const opacity = invlerp(0.14, 0.18, p) - invlerp(0.30, 0.34, p);
    s2El.style.opacity = Math.max(0, opacity).toFixed(3);
    s2El.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
  }

  s2Cards.forEach((card, i) => {
    const startP = 0.14 + i * 0.015;
    const progress = invlerp(startP, startP + 0.08, p);
    card.position.z = lerp(card.userData.startZ, card.userData.targetZ, progress);
    card.material.opacity = 1 - invlerp(0.30, 0.34, p);
  });
}

// ==========================================
// SCENE 3 — PROCESS TUNNEL
// ==========================================
const s3Elements = [];
if (!isMobile) {
  const cylGeo = new THREE.CylinderGeometry(180, 180, 1000, 32, 1, true);
  const wireGeo = new THREE.WireframeGeometry(cylGeo);
  const wireMat = new THREE.LineBasicMaterial({ color: 0xFF5C00, transparent: true, opacity: 0.08 });
  const tunnel = new THREE.LineSegments(wireGeo, wireMat);
  tunnel.position.z = -700;
  tunnel.rotation.x = Math.PI / 2;
  scene.add(tunnel);
  s3Elements.push({ mesh: tunnel, type: 'tunnel' });
}

const s3Rings = [];
const ringPositions = [-520, -600, -680, -760, -840];
const ringLabels = [
  "01 — SHARE YOUR BRIEF",
  "02 — TECH STACK SELECTION",
  "03 — UI/UX PROTOTYPING",
  "04 — DEVELOPMENT SPRINT",
  "05 — DEPLOY & HANDOVER"
];

let labelRenderer;
if (typeof THREE.CSS2DRenderer !== 'undefined') {
  labelRenderer = new THREE.CSS2DRenderer();
  labelRenderer.setSize(window.innerWidth, window.innerHeight);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0px';
  labelRenderer.domElement.style.pointerEvents = 'none';
  labelRenderer.domElement.style.zIndex = '5';
  document.body.appendChild(labelRenderer.domElement);
  
  window.addEventListener('resize', () => {
    if (labelRenderer) labelRenderer.setSize(window.innerWidth, window.innerHeight);
  });
}

ringPositions.forEach((zPos, i) => {
  const tGeo = new THREE.TorusGeometry(160, 1.5, 16, 100);
  const tMat = new THREE.MeshBasicMaterial({ color: 0xFF5C00, transparent: true, opacity: 0.25 });
  const ring = new THREE.Mesh(tGeo, tMat);
  ring.position.z = zPos;
  scene.add(ring);
  
  if (typeof THREE.CSS2DObject !== 'undefined') {
    const div = document.createElement('div');
    div.className = 'scene-label';
    div.textContent = ringLabels[i];
    div.style.color = '#FF5C00';
    div.style.marginTop = '-180px';
    const label = new THREE.CSS2DObject(div);
    label.position.set(0, 0, 0);
    ring.add(label);
  }
  
  s3Rings.push(ring);
});

function updateScene3(p) {
  const s3El = document.getElementById('s3');
  if (s3El) {
    const opacity = invlerp(0.34, 0.38, p) - invlerp(0.50, 0.56, p);
    s3El.style.opacity = Math.max(0, opacity).toFixed(3);
  }

  s3Rings.forEach((ring) => {
    const dist = Math.abs(camera.position.z - ring.position.z);
    const targetOpacity = dist < 40 ? 0.9 : 0.25;
    ring.material.opacity = lerp(ring.material.opacity, targetOpacity, 0.1);
    
    const fade = 1 - invlerp(0.52, 0.56, p);
    ring.material.opacity *= fade;
    if(ring.children[0]) {
      ring.children[0].element.style.opacity = fade.toFixed(3);
    }
  });
  
  s3Elements.forEach(item => {
    if (item.type === 'tunnel') {
      item.mesh.material.opacity = 0.08 * (1 - invlerp(0.52, 0.56, p));
    }
  });
}

// ==========================================
// SCENE 4 — PROJECT ORBIT
// ==========================================
const s4Cards = [];
let orbitRadius = isMobile ? 140 : 220;

PROJECTS.forEach((proj, i) => {
  const canvas = document.createElement('canvas');
  canvas.width = 200; canvas.height = 120;
  const ctx = canvas.getContext('2d');
  
  ctx.fillStyle = '#FAFAF8';
  ctx.fillRect(0, 0, 200, 120);
  ctx.strokeStyle = 'rgba(255,92,0,0.15)';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 200, 120);
  
  ctx.fillStyle = '#0F0F0D';
  ctx.font = '24px "Bebas Neue"';
  ctx.textAlign = 'center';
  ctx.fillText(proj.title.substring(0, 15) + '...', 100, 65);

  const tex = new THREE.CanvasTexture(canvas);
  const geo = new THREE.PlaneGeometry(80, 48);
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true });
  const mesh = new THREE.Mesh(geo, mat);
  
  mesh.userData = {
    baseAngle: (i / 6) * Math.PI * 2,
    projData: proj
  };
  
  scene.add(mesh);
  s4Cards.push(mesh);
});

function updateScene4(p) {
  const s4El = document.getElementById('s4');
  if (s4El) {
    const opacity = invlerp(0.56, 0.60, p) - invlerp(0.70, 0.74, p);
    s4El.style.opacity = Math.max(0, opacity).toFixed(3);
    s4El.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
  }

  const totalAngle = invlerp(0.56, 0.74, p) * Math.PI * 2 * 1.5;
  let closestCard = null;
  let minDiff = Infinity;

  s4Cards.forEach((card) => {
    const angle = card.userData.baseAngle + totalAngle;
    card.position.x = Math.sin(angle) * orbitRadius;
    card.position.z = -1000 + Math.cos(angle) * 80;
    card.lookAt(camera.position);

    let normAngle = angle % (Math.PI * 2);
    if (normAngle < 0) normAngle += Math.PI * 2;
    let diff = Math.min(normAngle, Math.PI * 2 - normAngle); 
    
    if (diff < minDiff) {
      minDiff = diff;
      closestCard = card;
    }
  });

  s4Cards.forEach((card) => {
    const isClosest = (card === closestCard);
    const targetScale = isClosest ? 1.2 : 0.8;
    const targetOpacity = isClosest ? 1.0 : 0.3;
    
    card.scale.setScalar(lerp(card.scale.x, targetScale, 0.1));
    card.material.opacity = lerp(card.material.opacity, targetOpacity, 0.1);
    
    const s4GlobalOp = invlerp(0.50, 0.56, p) - invlerp(0.70, 0.74, p);
    card.material.opacity *= Math.max(0, s4GlobalOp);
  });

  if (closestCard && p > 0.56 && p < 0.74) {
    const proj = closestCard.userData.projData;
    document.querySelector('.pc-genre').textContent = proj.genre;
    document.querySelector('.pc-title').textContent = proj.title;
    document.querySelector('.pc-desc').textContent = proj.desc;
    
    const tagsContainer = document.querySelector('.pc-tags');
    tagsContainer.innerHTML = '';
    proj.tags.forEach(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      tagsContainer.appendChild(span);
    });
    
    const cta = document.querySelector('.pc-cta');
    cta.onclick = () => window.open(proj.wa, '_blank');
  }
}

// ==========================================
// SCENE 5 — STATS CRASH
// ==========================================
let s5Triggered = false;
const statsData = [
  { id:'stat1', from:'left',   num:'100%', label:'Delivery Rate'  },
  { id:'stat2', from:'right',  num:'30+',  label:'MVPs Shipped'   },
  { id:'stat3', from:'top',    num:'12',   label:'Tech Stacks'    },
  { id:'stat4', from:'bottom', num:'7 Days',label:'Avg. Delivery' },
];

function updateScene5(p) {
  const s5El = document.getElementById('s5');
  if (s5El) {
    const opacity = invlerp(0.74, 0.78, p) - invlerp(0.84, 0.88, p);
    s5El.style.opacity = Math.max(0, opacity).toFixed(3);
  }

  if (p > 0.76 && !s5Triggered) {
    s5Triggered = true;
    statsData.forEach((s, i) => {
      const el = document.getElementById(s.id);
      if (el) {
        const fromX = s.from === 'left' ? '-120vw' : s.from === 'right' ? '120vw' : '0';
        const fromY = s.from === 'top' ? '-120vh' : s.from === 'bottom' ? '120vh' : '0';
        const numEl = el.querySelector('.stat-num');
        gsap.fromTo(numEl,
          { x: fromX, y: fromY, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.9, delay: i * 0.12, ease: 'expo.out' }
        );
      }
    });
  }
}

// ==========================================
// SCENE 6 — CONTACT LANDING
// ==========================================
let s6Triggered = false;

function updateScene6(p) {
  const s6El = document.getElementById('s6');
  if (s6El) {
    const opacity = invlerp(0.88, 0.92, p);
    s6El.style.opacity = Math.max(0, opacity).toFixed(3);
    s6El.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
  }

  if (p > 0.90 && !s6Triggered) {
    s6Triggered = true;
    gsap.from('#s6-head', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out' });
    gsap.from('#s6-sub',  { y: 40, opacity: 0, duration: 0.9, delay: 0.2, ease: 'expo.out' });
    gsap.from('.ccard',   { y: 50, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.4, ease: 'expo.out' });
  }

  if (p > 0.92) {
    globalCameraLerp = lerp(globalCameraLerp, 0.03, 0.1);
  } else {
    globalCameraLerp = lerp(globalCameraLerp, isMobile ? 0.1 : 0.08, 0.1);
  }
}

// ==========================================
// REVIEWS MODAL
// ==========================================
const uiDiv = document.getElementById('ui');
if(uiDiv) {
  const revBtn = document.createElement('button');
  revBtn.textContent = 'Reviews';
  revBtn.style.cssText = 'position:fixed; bottom:2rem; left:2rem; padding:0.8rem 1.5rem; background:#FF5C00; color:#FAFAF8; border:none; border-radius:100px; font-family:"IBM Plex Mono",monospace; font-weight:500; cursor:pointer; pointer-events:auto; z-index:1000; transition:background 0.3s; box-shadow: 0 8px 32px rgba(255,92,0,0.3);';
  revBtn.onmouseenter = () => revBtn.style.background = '#FF8C42';
  revBtn.onmouseleave = () => revBtn.style.background = '#FF5C00';
  uiDiv.appendChild(revBtn);

  const revModal = document.getElementById('revModal');
  const revClose = document.getElementById('revClose');
  const revList = document.getElementById('revList');
  const revForm = document.getElementById('revForm');
  const revStars = document.getElementById('revStars');
  const revRating = document.getElementById('revRating');

  if(revModal && revBtn && revClose && revList && revForm && revStars && revRating) {
    revBtn.addEventListener('click', () => {
      revModal.classList.remove('hidden');
      fetchReviews();
    });

    revClose.addEventListener('click', () => {
      revModal.classList.add('hidden');
    });

    async function fetchReviews() {
      revList.innerHTML = '<p style="color:#7A7A72; font-family:\'DM Sans\'">Loading reviews...</p>';
      try {
        const res = await fetch('/api/reviews');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        revList.innerHTML = '';
        
        if (data.reviews && data.reviews.length > 0) {
          data.reviews.forEach(r => {
            const div = document.createElement('div');
            div.style.cssText = 'background:#F2F0EC; padding:1.5rem; border-radius:12px; margin-bottom:1rem;';
            
            let starsHtml = '<span style="color:#FF5C00; font-size:1.2rem; letter-spacing:0.1em;">' + '★'.repeat(r.rating) + '<span style="color:#7A7A72; opacity:0.3">' + '★'.repeat(5-r.rating) + '</span></span>';
            
            div.innerHTML = `
              <div style="margin-bottom:0.5rem;">${starsHtml}</div>
              <p style="font-family:'DM Sans'; color:#0F0F0D; margin-bottom:0.8rem; font-style:italic;">"${r.reviewText}"</p>
              <div style="font-family:'IBM Plex Mono'; font-size:0.75rem; color:#7A7A72;">
                <strong style="color:#FF5C00">${r.name}</strong> • ${new Date(r.date).toLocaleDateString()}
              </div>
            `;
            revList.appendChild(div);
          });
        } else {
          revList.innerHTML = '<p style="color:#7A7A72; font-family:\'DM Sans\'">No reviews yet. Be the first!</p>';
        }
      } catch (err) {
        revList.innerHTML = '<p style="color:#7A7A72; font-family:\'DM Sans\'">Could not load reviews.</p>';
      }
    }

    const starsArr = ['★','★','★','★','★'];
    function renderStars(rating) {
      revStars.innerHTML = '';
      starsArr.forEach((s, i) => {
        const span = document.createElement('span');
        span.textContent = s;
        span.style.color = i < rating ? '#FF5C00' : '#7A7A72';
        span.style.opacity = i < rating ? '1' : '0.3';
        span.onclick = () => {
          revRating.value = i + 1;
          renderStars(i + 1);
        };
        revStars.appendChild(span);
      });
    }
    renderStars(5);

    revForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = revForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;

      const payload = {
        name: document.getElementById('revName').value,
        reviewText: document.getElementById('revText').value,
        rating: parseInt(revRating.value, 10)
      };

      try {
        const res = await fetch('/api/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        
        if(res.ok) {
          submitBtn.textContent = 'Submitted!';
          submitBtn.style.background = '#4CAF50';
          document.getElementById('revName').value = '';
          document.getElementById('revText').value = '';
          renderStars(5);
          
          setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '#FF5C00';
            submitBtn.disabled = false;
            fetchReviews();
          }, 1500);
        } else {
          throw new Error('Failed to submit');
        }
      } catch (err) {
        submitBtn.textContent = 'Error. Try again.';
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 2000);
      }
    });
  }
}

tick();
