/* ==========================================================================
   Pushpendra — Portfolio Data & Interactive Modules
   All project URLs, metrics, skills, and certificates are verified from
   Pushpendra51's public GitHub READMEs, PushpendraCV.pdf, and local assets.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Small DOM / Safety Helpers ---------- */
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const escapeUrl = (url) => {
    if (!url || typeof url !== 'string') return '';
    return /^(https?:\/\/|mailto:|tel:|assets\/|[a-zA-Z0-9._\-%/]+$)/.test(url) ? url : '';
  };

  const svgIcon = (paths, size = 16) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths;
    return svg;
  };

  /* ---------- Short Intro & Desktop Pointer ---------- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');
      window.setTimeout(() => preloader.remove(), 480);
    }, prefersReduced ? 80 : 620);
  }

  const hasFinePointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches;
  const mountDesktopCursor = () => {
    if (!hasFinePointer) return null;
    const controller = new AbortController();
    const { signal } = controller;
    const cursor = el('span', 'custom-cursor');
    const cursorHalo = el('span', 'custom-cursor-halo');
    cursor.setAttribute('aria-hidden', 'true');
    cursorHalo.setAttribute('aria-hidden', 'true');
    const particlePool = prefersReduced ? [] : Array.from({ length: 10 }, () => {
      const particle = el('span', 'cursor-particle');
      particle.setAttribute('aria-hidden', 'true');
      document.body.appendChild(particle);
      return { node: particle, animation: null };
    });
    document.body.append(cursor, cursorHalo);

    const hero = document.querySelector('.hero');
    const photoCard = document.querySelector('.hero-photo-card');
    if (photoCard && !prefersReduced) {
      const photoFrame = photoCard.querySelector('.hero-photo-frame');
      photoCard.addEventListener('pointermove', (event) => {
        const bounds = photoCard.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        photoCard.style.setProperty('--photo-rotate-y', `${((x - 0.5) * 4).toFixed(2)}deg`);
        photoCard.style.setProperty('--photo-rotate-x', `${((0.5 - y) * 3).toFixed(2)}deg`);
        if (photoFrame && photoFrame.contains(event.target)) {
          const frameBounds = photoFrame.getBoundingClientRect();
          photoFrame.style.setProperty('--photo-pointer-x', `${(((event.clientX - frameBounds.left) / frameBounds.width) * 100).toFixed(1)}%`);
          photoFrame.style.setProperty('--photo-pointer-y', `${(((event.clientY - frameBounds.top) / frameBounds.height) * 100).toFixed(1)}%`);
        } else {
          photoFrame?.style.removeProperty('--photo-pointer-x');
          photoFrame?.style.removeProperty('--photo-pointer-y');
        }
      }, { passive: true, signal });

      photoCard.addEventListener('pointerleave', () => {
        photoCard.style.removeProperty('--photo-rotate-x');
        photoCard.style.removeProperty('--photo-rotate-y');
        photoFrame?.style.removeProperty('--photo-pointer-x');
        photoFrame?.style.removeProperty('--photo-pointer-y');
      }, { signal });
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let cursorX = targetX;
    let cursorY = targetY;
    let haloX = targetX;
    let haloY = targetY;
    let pointerFrame = 0;
    let magneticButton = null;
    let particleIndex = 0;
    let lastParticleX = targetX;
    let lastParticleY = targetY;
    let cursorInitialized = false;
    const followPointer = () => {
      cursorX += (targetX - cursorX) * 0.34;
      cursorY += (targetY - cursorY) * 0.34;
      haloX += (targetX - haloX) * 0.17;
      haloY += (targetY - haloY) * 0.17;
      cursor.style.setProperty('--cursor-x', `${cursorX}px`);
      cursor.style.setProperty('--cursor-y', `${cursorY}px`);
      cursorHalo.style.setProperty('--cursor-x', `${haloX}px`);
      cursorHalo.style.setProperty('--cursor-y', `${haloY}px`);
      document.documentElement.style.setProperty('--pointer-x', `${(cursorX / window.innerWidth) * 100}%`);
      document.documentElement.style.setProperty('--pointer-y', `${(cursorY / window.innerHeight) * 100}%`);

      if (Math.abs(targetX - cursorX) + Math.abs(targetY - cursorY) > 0.4) {
        pointerFrame = window.requestAnimationFrame(followPointer);
      } else {
        pointerFrame = 0;
      }
    };

    const emitTrailParticle = (x, y) => {
      if (prefersReduced || !particlePool.length || Math.hypot(x - lastParticleX, y - lastParticleY) < 12) return;
      lastParticleX = x;
      lastParticleY = y;

      const particle = particlePool[particleIndex];
      const angle = (particleIndex / particlePool.length) * Math.PI * 2;
      particleIndex = (particleIndex + 1) % particlePool.length;
      if (typeof particle.node.animate !== 'function') return;
      particle.animation?.cancel();
      const animation = particle.node.animate([
        { transform: `translate3d(${x - 2}px, ${y - 2}px, 0) scale(1)`, opacity: 0.72 },
        { transform: `translate3d(${x + Math.cos(angle) * 13 - 2}px, ${y + Math.sin(angle) * 13 - 2}px, 0) scale(0.15)`, opacity: 0 }
      ], { duration: 460, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      particle.animation = animation;
      animation.onfinish = () => {
        if (particle.animation === animation) {
          animation.cancel();
          particle.animation = null;
        }
      };
    };

    const moveEvent = 'PointerEvent' in window ? 'pointermove' : 'mousemove';
    const overEvent = 'PointerEvent' in window ? 'pointerover' : 'mouseover';
    const outEvent = 'PointerEvent' in window ? 'pointerout' : 'mouseout';
    document.addEventListener(moveEvent, (event) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!cursorInitialized) {
        cursorX = targetX;
        cursorY = targetY;
        haloX = targetX;
        haloY = targetY;
        lastParticleX = targetX;
        lastParticleY = targetY;
        cursorInitialized = true;
        cursor.style.setProperty('--cursor-x', `${cursorX}px`);
        cursor.style.setProperty('--cursor-y', `${cursorY}px`);
        cursorHalo.style.setProperty('--cursor-x', `${haloX}px`);
        cursorHalo.style.setProperty('--cursor-y', `${haloY}px`);
      }
      emitTrailParticle(targetX, targetY);
      const pointerX = `${(targetX / window.innerWidth) * 100}%`;
      const pointerY = `${(targetY / window.innerHeight) * 100}%`;
      cursor.classList.add('is-visible');
      cursorHalo.classList.add('is-visible');
      document.body.classList.add('has-custom-cursor');
      if (prefersReduced) {
        cursor.style.setProperty('--cursor-x', `${targetX}px`);
        cursor.style.setProperty('--cursor-y', `${targetY}px`);
        cursorHalo.style.setProperty('--cursor-x', `${targetX}px`);
        cursorHalo.style.setProperty('--cursor-y', `${targetY}px`);
        document.documentElement.style.setProperty('--pointer-x', pointerX);
        document.documentElement.style.setProperty('--pointer-y', pointerY);
      } else if (!pointerFrame) {
        pointerFrame = window.requestAnimationFrame(followPointer);
      }

      if (!prefersReduced && hero && hero.contains(event.target)) {
        const bounds = hero.getBoundingClientRect();
        hero.style.setProperty('--hero-pointer-x', `${((targetX - bounds.left) / bounds.width) * 100}%`);
        hero.style.setProperty('--hero-pointer-y', `${((targetY - bounds.top) / bounds.height) * 100}%`);
      }

      const target = !prefersReduced && event.target instanceof Element ? event.target.closest('.btn') : null;
      if (magneticButton && magneticButton !== target) {
        magneticButton.style.removeProperty('--magnetic-x');
        magneticButton.style.removeProperty('--magnetic-y');
      }
      magneticButton = target;
      if (magneticButton) {
        const bounds = magneticButton.getBoundingClientRect();
        magneticButton.style.setProperty('--magnetic-x', `${Math.max(-7, Math.min(7, (targetX - bounds.left - bounds.width / 2) * 0.12))}px`);
        magneticButton.style.setProperty('--magnetic-y', `${Math.max(-5, Math.min(5, (targetY - bounds.top - bounds.height / 2) * 0.12))}px`);
      }
    }, { passive: true, signal });

    document.addEventListener(overEvent, (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest('a, button, [role="button"], .filter-btn');
      const project = target?.closest('.project-card');
      cursor.classList.toggle('is-active', !prefersReduced && Boolean(interactive));
      cursor.classList.toggle('is-project', Boolean(project));
      cursorHalo.classList.toggle('is-active', !prefersReduced && Boolean(interactive));
      cursorHalo.classList.toggle('is-project', Boolean(project));
    }, { signal });

    document.addEventListener(outEvent, (event) => {
      if (!event.relatedTarget) {
        cursor.classList.remove('is-visible', 'is-active', 'is-project');
        cursorHalo.classList.remove('is-visible', 'is-active', 'is-project');
        if (magneticButton) {
          magneticButton.style.removeProperty('--magnetic-x');
          magneticButton.style.removeProperty('--magnetic-y');
          magneticButton = null;
        }
      }
    }, { signal });

    document.addEventListener('pointerleave', () => {
      cursor.classList.remove('is-visible');
      cursorHalo.classList.remove('is-visible');
    }, { signal });

    const cleanup = () => {
      if (signal.aborted) return;
      controller.abort();
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      particlePool.forEach(({ animation, node }) => {
        animation?.cancel();
        node.remove();
      });
      cursor.remove();
      cursorHalo.remove();
      document.body.classList.remove('has-custom-cursor');
      document.documentElement.style.removeProperty('--pointer-x');
      document.documentElement.style.removeProperty('--pointer-y');
      hero?.style.removeProperty('--hero-pointer-x');
      hero?.style.removeProperty('--hero-pointer-y');
      if (photoCard) {
        photoCard.style.removeProperty('--photo-rotate-x');
        photoCard.style.removeProperty('--photo-rotate-y');
        const photoFrame = photoCard.querySelector('.hero-photo-frame');
        photoFrame?.style.removeProperty('--photo-pointer-x');
        photoFrame?.style.removeProperty('--photo-pointer-y');
      }
      if (magneticButton) {
        magneticButton.style.removeProperty('--magnetic-x');
        magneticButton.style.removeProperty('--magnetic-y');
      }
      document.querySelectorAll('.project-card').forEach((card) => {
        card.style.removeProperty('--project-pointer-x');
        card.style.removeProperty('--project-pointer-y');
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      });
    };
    window.addEventListener('pagehide', (event) => {
      if (!event.persisted) cleanup();
    }, { signal });
    return { signal, cleanup };
  };
  const desktopPointer = mountDesktopCursor();

  const ICONS = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>',
    info: '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',
    code: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>'
  };

  /* ---------- Verified Project Inventory (Exact Priority Order) ---------- */
  const PROJECTS = [
    {
      num: '01',
      id: 'datavista',
      title: 'DataVista',
      categoryLabel: 'Data Analytics',
      filters: ['data', 'fullstack', 'python'],
      featuredWide: true,
      subtitle: 'Full-stack CSV & Excel data analysis, profiling, quality diagnostics, and deterministic question-answering platform.',
      problem: 'Analysts and students often need fast data quality checks, descriptive statistics, and interactive BI charts from raw CSV/Excel files without paid APIs or unsafe code execution.',
      highlights: [
        'Dynamic cross-filtering slicers, KPI cards, Bar/Donut/Line/Scatter charts, and pivot matrices.',
        'Instant profiling for missing values, duplicate records, and mixed data types.',
        'Deterministic Pandas & NumPy query engine (no eval/exec or external AI API dependency).'
      ],
      metrics: [
        { value: '10 MB', label: 'Validated Upload Limit' },
        { value: '0 APIs', label: 'External AI Keys Needed' },
        { value: 'pytest', label: 'Automated API Tests' }
      ],
      stack: ['React 19', 'Vite', 'Recharts', 'FastAPI', 'Pydantic v2', 'Pandas', 'NumPy', 'pytest'],
      github: 'https://github.com/Pushpendra51/DataVista',
      live: 'https://data-vista-rho.vercel.app',
      liveLabel: 'Live Demo',
      previewType: 'datavista'
    },
    {
      num: '02',
      id: 'traffic-signs',
      title: 'Traffic Sign Recognition',
      categoryLabel: 'AI / Machine Learning',
      filters: ['ai', 'python'],
      subtitle: 'Deep learning computer vision system classifying 43 road traffic sign categories using a CNN trained with TensorFlow & Keras.',
      problem: 'Accurate real-time recognition of road signs under varied conditions is critical for driver-assistance and intelligent transportation systems.',
      highlights: [
        'Trained a 43-class Convolutional Neural Network on 30×30 RGB traffic sign images.',
        'Interactive Streamlit web app supporting custom uploads, 6 sample signs, top-5 predictions, and confidence scores.',
        'Includes desktop GUI, prediction history, training curves, and full confusion matrix evaluation.'
      ],
      metrics: [
        { value: '94.35%', label: 'Accuracy' },
        { value: '94.46%', label: 'Precision' },
        { value: '94.35%', label: 'Recall' },
        { value: '94.22%', label: 'F1-Score' }
      ],
      stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV', 'Pillow', 'Streamlit', 'Matplotlib'],
      github: 'https://github.com/Pushpendra51/Traffic-Signs-Recognition',
      live: 'https://traffic-signs-rec0gnition.streamlit.app/',
      liveLabel: 'Live Demo',
      image: 'assets/projects/traffic-sign-recognition-dashboard.png',
      imageAlt: 'Traffic Sign Recognition app home page with CNN metrics and sample signs',
      gallery: [
        { src: 'assets/projects/traffic-sign-recognition-dashboard.png', alt: 'Traffic Sign Recognition app home page with CNN metrics and sample signs' },
        { src: 'assets/projects/traffic-sign-gui.png', alt: 'Traffic Sign Recognition desktop GUI — Road work prediction' },
        { src: 'assets/projects/traffic-sign-accuracy.png', alt: 'CNN training and validation accuracy curve across epochs' },
        { src: 'assets/projects/traffic-sign-cm.png', alt: '43-class Traffic Sign Recognition confusion matrix' }
      ]
    },
    {
      num: '03',
      id: 'shopsphere',
      title: 'ShopSphere',
      categoryLabel: 'Full Stack Development',
      filters: ['fullstack', 'data', 'python'],
      subtitle: 'Full-stack MERN e-commerce platform paired with a Python business analytics module on the Olist e-commerce dataset.',
      problem: 'Unifies customer shopping workflows, role-based store administration, cloud media storage, and sales analytics in a single platform.',
      highlights: [
        'JWT authentication with bcrypt hashing, password reset, cart, wishlist, coupon validation, checkout, and order lifecycle tracking.',
        'Admin dashboard for products, stock, orders, users, Cloudinary image uploads, and CSV report export.',
        'Python/Pandas/Matplotlib analytics module examining monthly trends, payment methods, top products, states, and reviews.'
      ],
      metrics: [
        { value: 'MERN', label: 'Full-Stack Architecture' },
        { value: 'RBAC', label: 'Customer & Admin Roles' },
        { value: 'Olist', label: 'Analytics Dataset' }
      ],
      stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Python', 'Pandas'],
      github: 'https://github.com/Pushpendra51/ShopSphere',
      live: 'https://shop-sphere-plum.vercel.app/',
      liveLabel: 'Live Demo',
      image: 'assets/projects/shopsphere-home.png',
      imageAlt: 'ShopSphere e-commerce storefront homepage'
    },
    {
      num: '04',
      id: 'zippto-night-owl',
      title: 'Zippto Night Owl',
      categoryLabel: 'Data Analytics · Case Study',
      filters: ['data', 'python'],
      featuredWide: true,
      subtitle: 'AI-assisted BI and unit economics analysis answering: "Are late-night food delivery orders (12 AM – 4 AM IST) making or losing money?"',
      problem: 'Late-night delivery demand was growing, but leadership lacked validated unit economics and causal evidence on whether night operations and free-delivery promos generated profit.',
      methodology: 'Cleaned 340,249 raw rows in Python & DuckDB SQL (removed 3,702 duplicate rows, converted 102,224 UTC timestamps to IST, normalized 102,359 city-name rows into 4 cities) leaving 316,981 unique delivered orders over 16 weeks. Evaluated post-launch unit economics (28 Sep – 22 Nov 2026) and a 42,000-user free-delivery A/B experiment using SMD balance checks and a Poisson GEE weekly interaction model.',
      highlights: [
        'Night orders (16.89% post-launch share) yielded -₹24.36 contribution margin/order after ₹20.61L fixed store costs vs ₹94.88/order daytime.',
        'Hyderabad (-₹54.67) and Gurugram (-₹53.49) had the weakest night margins; all 4 cities were negative despite 85.72% repeat rate.',
        'Free delivery lifted night orders/user by +14.85% (p < 0.001) but cut contribution/user by -₹12.48 (₹40.30 → ₹27.82); conversion diff (+0.35 pp) was not significant.'
      ],
      recommendations: [
        'Do not roll out blanket free delivery for all late-night customers.',
        'Test targeted promotions with minimum basket thresholds and customer-level eligibility.',
        'Monitor contribution per assigned user, AOV, delivery costs, and weekly novelty decay (Poisson GEE p = 5.85 × 10⁻¹¹).'
      ],
      metrics: [
        { value: '316,981', label: 'Cleaned Delivered Orders' },
        { value: '−₹24.36', label: 'Night CM / Order' },
        { value: '₹94.88', label: 'Day CM / Order' },
        { value: '+14.85%', label: 'Promo Order Lift (p<0.001)' },
        { value: '−₹12.48', label: 'Promo CM / User Impact' },
        { value: '85.72%', label: 'Night Repeat Rate' }
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'DuckDB SQL', 'Plotly', 'Streamlit', 'A/B Testing', 'Poisson GEE'],
      github: 'https://github.com/Pushpendra51/zippto-night-owl',
      live: 'https://zippto-night-0wl.streamlit.app/',
      liveLabel: 'Live Dashboard',
      report: 'assets/projects/zippto-night-owl-report.pdf',
      previewType: 'zippto'
    },
    {
      num: '05',
      id: 'reelcraft-ai',
      title: 'ReelCraft AI',
      categoryLabel: 'Artificial Intelligence',
      filters: ['ai', 'python', 'fullstack'],
      subtitle: 'AI-powered short-form video reel generator turning uploaded images and text scripts into narrated 1080×1920 MP4 videos.',
      problem: 'Manual short-form video editing and voice-over synchronization are repetitive and slow for creators producing reels at scale.',
      highlights: [
        'ElevenLabs API generates natural AI voice-over narration directly from user scripts.',
        'Background worker pipeline uses FFmpeg to stitch images and audio into 1080×1920 MP4 reels.',
        'Includes live auto-refreshing processing status page and a generated reels gallery.'
      ],
      metrics: [
        { value: '1080×1920', label: 'Output MP4 Format' },
        { value: 'ElevenLabs', label: 'Voice Synthesis API' },
        { value: 'FFmpeg', label: 'Video Processing Engine' }
      ],
      stack: ['Python', 'Flask', 'ElevenLabs API', 'FFmpeg', 'Bootstrap 5', 'HTML/CSS', 'Render'],
      github: 'https://github.com/Pushpendra51/ReelCraft-AI',
      live: 'https://reelcraft-ai.onrender.com/',
      liveLabel: 'Live Demo',
      statusNote: 'Render free-tier may sleep on cold start',
      image: 'reelcraft-hero.png',
      imageAlt: 'ReelCraft AI web application interface'
    },
    {
      num: '06',
      id: 'cityzen',
      title: 'CityZen',
      categoryLabel: 'Full Stack Development',
      filters: ['fullstack'],
      subtitle: 'Smart city complaint management portal enabling citizens to report urban issues and authorities to triage and resolve them.',
      problem: 'Local civic issues like potholes, broken streetlights, and uncollected garbage often lack transparent status tracking and structured prioritization.',
      highlights: [
        'JWT & bcryptjs authentication with separate Citizen and Admin role-based portals.',
        'Urgency-based priority scoring and live status workflow (Pending → In Progress → Resolved).',
        'Admin panel to view, filter, update statuses, and manage submitted complaints.'
      ],
      metrics: [
        { value: 'MERN', label: 'React + Express + MongoDB' },
        { value: 'JWT', label: 'Protected Role Routes' },
        { value: '3-Stage', label: 'Complaint Lifecycle' }
      ],
      stack: ['React.js', 'React Router v7', 'Axios', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
      github: 'https://github.com/Pushpendra51/CityZen',
      live: 'https://cityzen-3y6d.vercel.app/',
      liveLabel: 'Live Demo',
      image: 'cityzen-hero.png',
      imageAlt: 'CityZen Smart City Complaint Management landing page'
    },
    {
      num: '07',
      id: 'boat-sales',
      title: 'BoAt Sales & Profit Analytics',
      categoryLabel: 'Data Analytics',
      filters: ['data'],
      subtitle: 'Interactive Power BI dashboard evaluating sales performance, profitability, customer segments, payment modes, and regions.',
      problem: 'Raw transaction spreadsheets obscure which regions, segments, and categories drive revenue versus profit margin.',
      highlights: [
        'Built with Power Query transformations, custom DAX measures, KPI cards, and cross-filtering slicers.',
        'Compares monthly sales and profit trends across payment methods, shipping modes, and customer segments.',
        'Includes interactive online Power BI dashboard link.'
      ],
      metrics: [
        { value: 'Power BI', label: 'Interactive BI Report' },
        { value: 'DAX', label: 'KPI & Margin Measures' }
      ],
      stack: ['Power BI', 'Power Query', 'DAX', 'Microsoft Excel', 'Data Visualization'],
      github: 'https://github.com/Pushpendra51/BoAt-Sales-and-Profit-Analytics-Dashboard',
      live: 'https://app.powerbi.com/view?r=eyJrIjoiZjM5NjRiZTQtZDAyZC00ZjM1LWI1YTItYmNkZWY2NTZhMmU4IiwidCI6ImUxNGU3M2ViLTUyNTEtNDM4OC04ZDY3LThmOWYyZTJkNWE0NiIsImMiOjEwfQ%3D%3D',
      liveLabel: 'Live Power BI',
      image: 'boat.png',
      imageAlt: 'BoAt Sales and Profit Analytics Power BI dashboard'
    },
    {
      num: '08',
      id: 'ipl-dashboard',
      title: 'IPL Cricket Analytics Dashboard',
      categoryLabel: 'Data Analytics',
      filters: ['data'],
      subtitle: 'Interactive Microsoft Excel dashboard analyzing IPL seasons, team performance, toss decisions, venues, and player awards.',
      problem: 'Multi-season cricket records across teams and stadiums require interactive slicing to quickly inspect win patterns and top performers.',
      highlights: [
        'Built with Pivot Tables, dynamic charts, and interactive season slicers (2008–2023).',
        'Visualizes bat-first vs field-first wins, toss decision impact, top venues, title winners, and Man of the Match leaders.',
        'Published as a shareable Excel workbook on OneDrive.'
      ],
      metrics: [
        { value: '2008–23', label: 'IPL Seasons Covered' },
        { value: 'Excel', label: 'Pivot Tables & Slicers' }
      ],
      stack: ['Microsoft Excel', 'Pivot Tables', 'Slicers', 'Data Analysis', 'Dashboarding'],
      github: 'https://github.com/Pushpendra51/IPL-Cricket-Analytics-Dashboard',
      live: 'https://1drv.ms/x/c/65f7b432462e96bb/IQDYQrFomoQ0QoVM9iSr9xqfATBOc-GB98HVCcJJXvGIyxU',
      liveLabel: 'Live Excel',
      image: 'ipl-dashboard.png',
      imageAlt: 'IPL Cricket Analytics Dashboard built in Microsoft Excel'
    },
    {
      num: '09',
      id: 'house-price-prediction',
      title: 'House Price Prediction System',
      categoryLabel: 'Machine Learning',
      filters: ['ai', 'python', 'fullstack'],
      subtitle: 'End-to-end ML web application predicting California housing prices using a Random Forest Regressor, Flask, and Plotly.',
      problem: 'Demonstrates turning a complete exploratory analysis and ML preprocessing pipeline into an interactive valuation tool.',
      highlights: [
        '7 structured notebooks covering EDA, train/test split, categorical handling, feature scaling, and model pipelines.',
        'Interactive Plotly EDA views, live price prediction, feature importance, and downloadable CSV/PDF reports.',
        'Trained on the California Housing dataset (1990 census block groups).'
      ],
      metrics: [
        { value: '7', label: 'ML Pipeline Notebooks' },
        { value: 'RF', label: 'Random Forest Regressor' }
      ],
      stack: ['Python', 'Flask', 'Scikit-Learn', 'Pandas', 'NumPy', 'Plotly', 'Joblib', 'Bootstrap 5'],
      github: 'https://github.com/Pushpendra51/House-Price-Prediction-System',
      cardPreviewType: 'houseprice',
      image: 'assets/projects/houseprice-hero.png',
      imageAlt: 'House Price Prediction System hero visual'
    },
    {
      num: '10',
      id: 'superstore-eda',
      title: 'Superstore Sales Analysis',
      categoryLabel: 'Python Development',
      filters: ['data', 'python'],
      subtitle: 'Exploratory Data Analysis (EDA) project in Python and Jupyter Notebook uncovering sales trends and profit insights on the Superstore dataset.',
      problem: 'Translating raw retail order logs into structured visual trends that highlight profitable and underperforming categories.',
      highlights: [
        'Performed data exploration, cleaning, trend analysis, and business performance visualizations in Jupyter Notebook.',
        'Repository published as an open Python EDA reference project.'
      ],
      metrics: [
        { value: 'EDA', label: 'Jupyter Notebook Study' },
        { value: 'Python', label: 'Pandas & Visualization' }
      ],
      stack: ['Python', 'Jupyter Notebook', 'Pandas', 'EDA', 'Data Visualization'],
      github: 'https://github.com/Pushpendra51/SuperstoreSalesAnalysis-Python-project',
      previewType: 'superstore'
    }
  ];

  const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'data', label: 'Data Analytics' },
    { key: 'ai', label: 'AI / ML' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'python', label: 'Python' }
  ];

  /* ---------- Verified Skills (7 Domains) ---------- */
  const SKILL_CATEGORIES = [
    {
      name: 'Programming Languages',
      icon: ICONS.code,
      items: [
        { name: 'Python', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'C', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
        { name: 'C++', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
        { name: 'Java', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
        { name: 'SQL' }
      ]
    },
    {
      name: 'Frontend Development',
      icon: ICONS.layout,
      items: [
        { name: 'React.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'HTML5', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS3', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        { name: 'Tailwind CSS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'Bootstrap 5', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
        { name: 'Vite', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
        { name: 'Recharts' }
      ]
    },
    {
      name: 'Backend Development',
      icon: ICONS.server,
      items: [
        { name: 'Node.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', adaptive: true },
        { name: 'Flask', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg', adaptive: true },
        { name: 'FastAPI', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
        { name: 'REST APIs' },
        { name: 'JWT Auth' }
      ]
    },
    {
      name: 'Data Analytics',
      icon: ICONS.chart,
      items: [
        { name: 'Pandas', img: 'https://cdn.simpleicons.org/pandas/150458', adaptive: true },
        { name: 'NumPy', img: 'https://cdn.simpleicons.org/numpy/013243', adaptive: true },
        { name: 'Power BI' },
        { name: 'DAX' },
        { name: 'Excel', img: 'https://img.icons8.com/color/48/ms-excel.png' },
        { name: 'Plotly', img: 'https://cdn.simpleicons.org/plotly/3F4F75', adaptive: true },
        { name: 'Matplotlib' }
      ]
    },
    {
      name: 'Machine Learning & AI',
      icon: ICONS.cpu,
      items: [
        { name: 'Scikit-Learn', img: 'https://cdn.simpleicons.org/scikitlearn/F7931E' },
        { name: 'TensorFlow', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
        { name: 'Keras', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg' },
        { name: 'OpenCV', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg' },
        { name: 'CNNs' },
        { name: 'ElevenLabs API' },
        { name: 'FFmpeg' }
      ]
    },
    {
      name: 'Databases',
      icon: ICONS.db,
      items: [
        { name: 'MongoDB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
        { name: 'Mongoose' },
        { name: 'MySQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
        { name: 'PostgreSQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
        { name: 'SQLAlchemy' },
        { name: 'DuckDB' }
      ]
    },
    {
      name: 'Developer Tools',
      icon: ICONS.wrench,
      items: [
        { name: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub', img: 'https://cdn.simpleicons.org/github/181717', adaptive: true },
        { name: 'VS Code', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { name: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
        { name: 'Jupyter', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg' },
        { name: 'Streamlit', img: 'https://cdn.simpleicons.org/streamlit/FF4B4B' },
        { name: 'Vercel', img: 'https://cdn.simpleicons.org/vercel/000000', adaptive: true },
        { name: 'Render', img: 'https://cdn.simpleicons.org/render/46E3B7' },
        { name: 'Cloudinary' }
      ]
    }
  ];

  /* ---------- Verified Certifications (Exact Titles & Dates from Images) ---------- */
  const CERTIFICATES = [
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      issuer: 'Oracle University',
      date: '02 May 2026',
      category: 'AI Foundations',
      src: 'AI%20oracle.png'
    },
    {
      title: 'Privacy and Security in Online Social Media',
      issuer: 'NPTEL · IIIT Hyderabad (Elite, 73%)',
      date: 'Jul–Oct 2025',
      category: 'NPTEL',
      src: 'PSOM.png'
    },
    {
      title: 'The Ultimate Job Ready Data Science Course',
      issuer: 'CodeWithHarry',
      date: '10 Sep 2025',
      category: 'Course',
      src: 'Ultimate.png'
    },
    {
      title: 'Basics of DSA using C++ (Grade A)',
      issuer: 'Centre for Professional Enhancement · Lovely Professional University',
      date: '13 Aug 2025',
      category: 'DSA',
      src: 'Basics%20of%20DSA.png'
    },
    {
      title: 'Social Networks',
      issuer: 'NPTEL · IIT Madras (57%)',
      date: 'Jan–Apr 2025',
      category: 'NPTEL',
      src: 'Social.png'
    },
    {
      title: 'Object Oriented Programming',
      issuer: 'iamneo · Lovely Professional University (72 hrs)',
      date: '05 Dec 2024',
      category: 'Course',
      src: 'cpp.png'
    },
    {
      title: 'Data Structures and Algorithms',
      issuer: 'iamneo · Lovely Professional University (72 hrs)',
      date: '05 Dec 2024',
      category: 'DSA',
      src: 'DSA%20%282%29.png'
    },
    {
      title: 'Java Programming',
      issuer: 'iamneo · LPU (Duration: Jan–May 2025; verify printed date)',
      date: 'Date TBD*',
      category: 'Course',
      src: 'java.png'
    },
    {
      title: 'Computer Programming',
      issuer: 'iamneo · Lovely Professional University (72 hrs)',
      date: '16 May 2024',
      category: 'Course',
      src: 'c%20certificate.png'
    },
    {
      title: 'Python for Beginners',
      issuer: 'Simplilearn SkillUP',
      date: '29 Mar 2024',
      category: 'Course',
      src: 'python%20simpli.png'
    },
    {
      title: 'Build a Thon Hackathon',
      issuer: 'Board Infinity · Apna College LPU (Participation)',
      date: '16 Apr 2024',
      category: 'Hackathon',
      src: 'Build%20a%20thon.png'
    },
    {
      title: 'Code Off Duty — A Web Hackathon',
      issuer: 'Coding Wise (Participation)',
      date: '09 Mar 2024',
      category: 'Hackathon',
      src: 'Hackathon.png'
    }
  ];

  /* ---------- Toast Notifications ---------- */
  const toastContainer = document.getElementById('toast-container');
  const showToast = (title, message = '', type = 'info') => {
    if (!toastContainer) return;
    const t = el('div', `toast ${type}`);
    t.appendChild(el('strong', '', title));
    if (message) t.appendChild(el('span', '', message));
    toastContainer.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateX(20px)';
      t.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => t.remove(), 260);
    }, 3600);
  };

  /* ---------- Keyboard Easter Egg ---------- */
  let easterEggIndex = 0;
  let easterEggLastKeyAt = 0;
  document.addEventListener('keydown', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;

    const now = Date.now();
    if (now - easterEggLastKeyAt > 1800) easterEggIndex = 0;
    easterEggLastKeyAt = now;
    const key = event.key.toLowerCase();
    const sequence = ['p', 'u', 's', 'h'];
    if (key === sequence[easterEggIndex]) {
      easterEggIndex += 1;
    } else {
      easterEggIndex = key === sequence[0] ? 1 : 0;
    }

    if (easterEggIndex === sequence.length) {
      easterEggIndex = 0;
      document.body.classList.add('amber-signal');
      showToast('Signal found', 'A little warmth for the journey.', 'success');
      window.setTimeout(() => document.body.classList.remove('amber-signal'), 2800);
    }
  });

  /* ---------- Theme Toggle ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  const syncThemeAria = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(isLight));
  };
  syncThemeAria();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('theme', 'dark'); } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        try { localStorage.setItem('theme', 'light'); } catch (e) {}
      }
      syncThemeAria();
    });
  }

  /* ---------- Header, Mobile Nav, Scroll Progress & Back-to-Top ---------- */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navToggle = document.getElementById('nav-toggle');
  const navLinksWrap = document.getElementById('nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if (navToggle && navLinksWrap) {
    const mobileNav = window.matchMedia('(max-width: 860px)');
    const syncNavAccessibility = () => {
      const hidden = mobileNav.matches && !navLinksWrap.classList.contains('open');
      navLinksWrap.inert = hidden;
      navLinksWrap.setAttribute('aria-hidden', String(hidden));
    };
    const closeNav = () => {
      navLinksWrap.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      syncNavAccessibility();
    };
    syncNavAccessibility();
    navToggle.addEventListener('click', () => {
      const isOpen = navLinksWrap.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      syncNavAccessibility();
    });
    navLinks.forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinksWrap.classList.contains('open')) {
        closeNav();
        navToggle.focus();
      }
    });
    mobileNav.addEventListener('change', closeNav);
  }

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('visible', y > 480);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
    }

    let current = sections[0]?.id || 'home';
    const offset = y + 160;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) current = sec.id;
    }
    if (window.innerHeight + Math.round(y) >= document.documentElement.scrollHeight - 40) {
      current = sections[sections.length - 1]?.id || current;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Lightbox ---------- */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbCounter = document.getElementById('lb-counter');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  let lbItems = [];
  let lbIndex = 0;
  let lastFocused = null;

  const renderLightbox = () => {
    const item = lbItems[lbIndex];
    if (!item || !lbImg) return;
    lbImg.src = escapeUrl(item.src);
    lbImg.alt = item.alt || '';
    if (lbCaption) lbCaption.textContent = item.alt || '';
    if (lbCounter) lbCounter.textContent = lbItems.length > 1 ? `${lbIndex + 1} / ${lbItems.length}` : '';
    if (lbPrev) lbPrev.style.display = lbItems.length > 1 ? 'inline-flex' : 'none';
    if (lbNext) lbNext.style.display = lbItems.length > 1 ? 'inline-flex' : 'none';
  };

  const openLightbox = (items, startIdx = 0) => {
    if (!lb || !items.length) return;
    lastFocused = document.activeElement;
    lbItems = items;
    lbIndex = Math.max(0, Math.min(startIdx, items.length - 1));
    renderLightbox();
    lb.hidden = false;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose?.focus();
  };

  const closeLightbox = () => {
    if (!lb || !lb.classList.contains('open')) return;
    lb.classList.remove('open');
    lb.hidden = true;
    document.body.style.overflow = modal?.classList.contains('open') ? 'hidden' : '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  const stepLightbox = (delta) => {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    renderLightbox();
  };

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  lbNext?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

  /* ---------- Project Detail Modal ---------- */
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');
  let modalLastFocus = null;

  const closeModal = () => {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.hidden = true;
    document.body.style.overflow = '';
    if (modalLastFocus && typeof modalLastFocus.focus === 'function') modalLastFocus.focus();
  };

  const openProjectModal = (p) => {
    if (!modal || !modalContent) return;
    modalLastFocus = document.activeElement;
    modalContent.innerHTML = '';

    const header = el('div', 'modal-header');
    header.appendChild(el('div', 'modal-eyebrow', `Project ${p.num} · ${p.categoryLabel}`));
    const title = el('h3', 'modal-title', p.title);
    title.id = 'modal-title';
    header.appendChild(title);
    header.appendChild(el('p', 'modal-subtitle', p.subtitle));
    modalContent.appendChild(header);

    const addTextSection = (heading, text) => {
      const s = el('div', 'modal-section');
      s.appendChild(el('h4', '', heading));
      s.appendChild(el('p', '', text));
      modalContent.appendChild(s);
    };

    const addListSection = (heading, items) => {
      const s = el('div', 'modal-section');
      s.appendChild(el('h4', '', heading));
      const ul = el('ul', 'modal-list');
      items.forEach((item) => ul.appendChild(el('li', '', item)));
      s.appendChild(ul);
      modalContent.appendChild(s);
    };

    addTextSection('Problem It Solves', p.problem);
    if (p.methodology) addTextSection('Data Cleaning & Methodology', p.methodology);
    addListSection('Key Features & Verified Findings', p.highlights);
    if (p.recommendations) addListSection('Business Recommendations', p.recommendations);

    if (p.metrics?.length) {
      const ms = el('div', 'modal-section');
      ms.appendChild(el('h4', '', 'Verified Highlights'));
      const grid = el('div', 'modal-metrics');
      p.metrics.forEach((m) => {
        const card = el('div', 'modal-metric');
        card.appendChild(el('strong', '', m.value));
        card.appendChild(el('span', '', m.label));
        grid.appendChild(card);
      });
      ms.appendChild(grid);
      modalContent.appendChild(ms);
    }

    const techSec = el('div', 'modal-section');
    techSec.appendChild(el('h4', '', 'Technology Stack'));
    const tags = el('div', 'tech-tags');
    p.stack.forEach((t) => tags.appendChild(el('span', 'tech-tag', t)));
    techSec.appendChild(tags);
    modalContent.appendChild(techSec);

    const galleryList = p.gallery || (p.image ? [{ src: p.image, alt: p.imageAlt || p.title }] : []);
    if (galleryList.length) {
      const gs = el('div', 'modal-section');
      gs.appendChild(el('h4', '', 'Screenshots'));
      const gGrid = el('div', 'modal-gallery');
      galleryList.forEach((item, idx) => {
        const img = document.createElement('img');
        img.src = escapeUrl(item.src);
        img.alt = item.alt;
        img.loading = 'lazy';
        img.addEventListener('click', () => openLightbox(galleryList, idx));
        gGrid.appendChild(img);
      });
      gs.appendChild(gGrid);
      modalContent.appendChild(gs);
    }

    const actions = el('div', 'modal-actions');
    const ghLink = el('a', 'btn btn-secondary btn-sm');
    ghLink.href = escapeUrl(p.github);
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.appendChild(svgIcon(ICONS.github, 15));
    ghLink.appendChild(el('span', '', 'View on GitHub'));
    actions.appendChild(ghLink);

    if (p.live) {
      const liveLink = el('a', 'btn btn-primary btn-sm');
      liveLink.href = escapeUrl(p.live);
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.appendChild(svgIcon(ICONS.external, 15));
      liveLink.appendChild(el('span', '', p.liveLabel || 'Live Demo'));
      actions.appendChild(liveLink);
    }

    if (p.report) {
      const repLink = el('a', 'btn btn-ghost btn-sm');
      repLink.href = escapeUrl(p.report);
      repLink.target = '_blank';
      repLink.rel = 'noopener noreferrer';
      repLink.appendChild(svgIcon(ICONS.file, 15));
      repLink.appendChild(el('span', '', 'Project Report (PDF)'));
      actions.appendChild(repLink);
    }

    if (p.statusNote) {
      actions.appendChild(el('span', 'project-status-note', p.statusNote));
    }

    modalContent.appendChild(actions);
    modal.hidden = false;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener('keydown', (e) => {
    if (lb?.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    } else if (modal?.classList.contains('open') && e.key === 'Escape') {
      closeModal();
    }
  });

  /* ---------- Project Artwork (not presented as product screenshots) ---------- */
  const buildPreviewBoard = (type) => {
    const board = el('div', `preview-board theme-${type}`);
    const artwork = {
      datavista: { mark: 'DV', title: 'DataVista', label: 'DATA ANALYTICS · FULL STACK', note: 'Explore data. Find the signal.' },
      houseprice: { mark: 'HP', title: 'House Price Prediction System', label: 'CALIFORNIA HOUSING · RANDOM FOREST', note: 'An end-to-end machine-learning home valuation workflow.' },
      zippto: { mark: 'ZN', title: 'Zippto Night Owl', label: 'BUSINESS INTELLIGENCE · SQL', note: 'A late-night unit economics case study.' },
      superstore: { mark: 'EDA', title: 'Retail Analytics', label: 'PYTHON · EXPLORATORY DATA', note: 'Turning sales records into useful patterns.' }
    }[type] || { mark: '</>', title: 'Project', label: 'SOFTWARE ENGINEERING', note: 'Selected project work.' };
    board.setAttribute('role', 'img');
    board.setAttribute('aria-label', `Illustrative title artwork for ${artwork.title}; not a product screenshot.`);
    board.appendChild(el('span', 'preview-mark', artwork.mark));
    const content = el('div', 'preview-art-copy');
    content.appendChild(el('span', 'preview-art-label', artwork.label));
    content.appendChild(el('h4', '', artwork.title));
    content.appendChild(el('p', '', artwork.note));
    board.appendChild(content);
    board.appendChild(el('span', 'preview-art-orbit', ''));
    return board;
  };

  /* ---------- Render Projects & Filters ---------- */
  const filtersEl = document.getElementById('project-filters');
  const projectsGrid = document.getElementById('projects-grid');

  const renderProjects = () => {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';

    PROJECTS.forEach((p) => {
      const card = el('article', `project-card reveal${p.featuredWide ? ' is-featured-wide' : ''}`);
      card.dataset.filters = p.filters.join(' ');
      card.dataset.projectId = p.id;

      const media = el('div', 'project-media');
      media.appendChild(el('span', 'project-index', p.num));
      media.appendChild(el('span', 'project-cat-badge', p.categoryLabel));

      if (p.cardPreviewType) {
        media.appendChild(buildPreviewBoard(p.cardPreviewType));
      } else if (p.image) {
        const img = document.createElement('img');
        img.src = escapeUrl(p.image);
        img.alt = p.imageAlt || p.title;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', `View ${p.title} project image`);
        img.tabIndex = 0;
        img.loading = 'lazy';
        img.decoding = 'async';
        const showGallery = () => {
          const list = p.gallery || [{ src: p.image, alt: p.imageAlt || p.title }];
          openLightbox(list, 0);
        };
        img.addEventListener('click', showGallery);
        img.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            showGallery();
          }
        });
        media.appendChild(img);
      } else if (p.previewType) {
        media.appendChild(buildPreviewBoard(p.previewType));
      }
      card.appendChild(media);

      const body = el('div', 'project-body');
      const titleRow = el('div', 'project-title-row');
      titleRow.appendChild(el('h3', 'project-title', p.title));
      body.appendChild(titleRow);

      body.appendChild(el('p', 'project-subtitle', p.subtitle));

      const problem = el('div', 'project-problem');
      problem.appendChild(el('strong', '', 'Problem: '));
      problem.appendChild(document.createTextNode(p.problem));
      body.appendChild(problem);

      const ul = el('ul', 'project-highlights');
      p.highlights.slice(0, p.featuredWide ? 3 : 2).forEach((h) => ul.appendChild(el('li', '', h)));
      body.appendChild(ul);

      const tags = el('div', 'tech-tags');
      p.stack.slice(0, 7).forEach((t) => tags.appendChild(el('span', 'tech-tag', t)));
      if (p.stack.length > 7) tags.appendChild(el('span', 'tech-tag', `+${p.stack.length - 7}`));
      body.appendChild(tags);

      const footer = el('div', 'project-footer');
      const actions = el('div', 'project-actions');

      const gh = el('a', 'btn btn-secondary btn-sm');
      gh.href = escapeUrl(p.github);
      gh.target = '_blank';
      gh.rel = 'noopener noreferrer';
      gh.appendChild(svgIcon(ICONS.github, 14));
      gh.appendChild(el('span', '', 'GitHub'));
      actions.appendChild(gh);

      if (p.live) {
        const lv = el('a', 'btn btn-primary btn-sm');
        lv.href = escapeUrl(p.live);
        lv.target = '_blank';
        lv.rel = 'noopener noreferrer';
        lv.appendChild(svgIcon(ICONS.external, 14));
        lv.appendChild(el('span', '', p.liveLabel || 'Live Demo'));
        actions.appendChild(lv);
      }

      if (p.report) {
        const rp = el('a', 'btn btn-ghost btn-sm');
        rp.href = escapeUrl(p.report);
        rp.target = '_blank';
        rp.rel = 'noopener noreferrer';
        rp.appendChild(svgIcon(ICONS.file, 14));
        rp.appendChild(el('span', '', 'PDF Report'));
        actions.appendChild(rp);
      }

      const details = el('button', 'btn btn-ghost btn-sm');
      details.type = 'button';
      details.appendChild(svgIcon(ICONS.info, 14));
      details.appendChild(el('span', '', 'Details'));
      details.addEventListener('click', () => openProjectModal(p));

      footer.appendChild(actions);
      footer.appendChild(details);
      body.appendChild(footer);

      if (p.statusNote) {
        body.appendChild(el('div', 'project-status-note', `Note: ${p.statusNote}`));
      }

      card.appendChild(body);
      projectsGrid.appendChild(card);
    });
  };

  const renderFilters = () => {
    if (!filtersEl) return;
    filtersEl.innerHTML = '';

    FILTERS.forEach((f, idx) => {
      const count = f.key === 'all'
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.filters.includes(f.key)).length;

      const btn = el('button', `filter-btn${idx === 0 ? ' active' : ''}`);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.appendChild(el('span', '', f.label));
      btn.appendChild(el('span', 'filter-count', String(count)));

      btn.addEventListener('click', () => {
        filtersEl.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        projectsGrid.querySelectorAll('.project-card').forEach((card) => {
          const tags = (card.dataset.filters || '').split(' ');
          const match = f.key === 'all' || tags.includes(f.key);
          if (match) {
            card.classList.remove('is-hidden', 'filter-out');
            card.classList.add('visible', 'filter-in');
            window.setTimeout(() => card.classList.remove('filter-in'), 320);
          } else {
            card.classList.remove('filter-in');
            card.classList.add('filter-out');
            window.setTimeout(() => {
              if (card.classList.contains('filter-out')) card.classList.add('is-hidden');
            }, 200);
          }
        });
      });

      filtersEl.appendChild(btn);
    });
  };

  renderProjects();
  renderFilters();

  if (projectsGrid && desktopPointer && !prefersReduced) {
    projectsGrid.addEventListener('pointermove', (event) => {
      const card = event.target instanceof Element ? event.target.closest('.project-card') : null;
      if (!card || event.pointerType === 'touch') return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-y * 2.4).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(x * 2.4).toFixed(2)}deg`);
      card.style.setProperty('--project-pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
      card.style.setProperty('--project-pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    }, { passive: true, signal: desktopPointer.signal });
    projectsGrid.addEventListener('pointerout', (event) => {
      const card = event.target instanceof Element ? event.target.closest('.project-card') : null;
      if (card && !card.contains(event.relatedTarget)) {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
        card.style.removeProperty('--project-pointer-x');
        card.style.removeProperty('--project-pointer-y');
      }
    }, { signal: desktopPointer.signal });
  }

  /* ---------- Render Skills ---------- */
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    SKILL_CATEGORIES.forEach((cat) => {
      const card = el('article', 'skill-card reveal');
      const head = el('div', 'skill-card-head');
      const iconBox = el('span', 'skill-card-icon');
      iconBox.appendChild(svgIcon(cat.icon, 20));
      head.appendChild(iconBox);

      const meta = el('div');
      meta.appendChild(el('h3', 'skill-card-title', cat.name));
      meta.appendChild(el('span', 'skill-card-count', `${cat.items.length} skills`));
      head.appendChild(meta);
      card.appendChild(head);

      const list = el('div', 'skill-list');
      cat.items.forEach((item) => {
        const chip = el('span', 'skill-chip');
        if (item.img) {
          const img = document.createElement('img');
          img.src = escapeUrl(item.img);
          img.alt = '';
          img.width = 16;
          img.height = 16;
          img.loading = 'lazy';
          if (item.adaptive) img.className = 'icon-adaptive';
          chip.appendChild(img);
        }
        chip.appendChild(document.createTextNode(item.name));
        list.appendChild(chip);
      });
      card.appendChild(list);
      skillsGrid.appendChild(card);
    });
  }

  /* ---------- Render Coding Profiles ---------- */
  const profilesGrid = document.getElementById('profiles-grid');
  const buildRing = (fraction, value, label) => {
    const r = 46;
    const c = 2 * Math.PI * r;
    const wrap = el('div', 'cp-ring');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 112 112');
    svg.setAttribute('aria-hidden', 'true');
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bg.setAttribute('class', 'ring-bg');
    bg.setAttribute('cx', '56');
    bg.setAttribute('cy', '56');
    bg.setAttribute('r', String(r));
    const fg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    fg.setAttribute('class', 'ring-fg');
    fg.setAttribute('cx', '56');
    fg.setAttribute('cy', '56');
    fg.setAttribute('r', String(r));
    fg.setAttribute('stroke-dasharray', c.toFixed(1));
    fg.setAttribute('stroke-dashoffset', (c * (1 - fraction)).toFixed(1));
    svg.appendChild(bg);
    svg.appendChild(fg);
    wrap.appendChild(svg);

    const center = el('div', 'cp-ring-center');
    center.appendChild(el('strong', '', value));
    center.appendChild(el('small', '', label));
    wrap.appendChild(center);
    return wrap;
  };

  const buildBars = (rows) => {
    const wrap = el('div', 'cp-bars');
    rows.forEach(([lbl, num, pct, cls]) => {
      const row = el('div', 'cp-bar-row');
      row.appendChild(el('span', 'cp-bar-lbl', lbl));
      const track = el('div', 'cp-bar-track');
      const fill = el('div', `cp-bar-fill ${cls}`);
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el('span', 'cp-bar-num', String(num)));
      wrap.appendChild(row);
    });
    return wrap;
  };

  const buildProfileCard = (opts) => {
    const card = el('article', `cp-card ${opts.cls} reveal`);
    const head = el('div', 'cp-head');
    const brand = el('div', 'cp-brand');
    brand.appendChild(el('div', 'cp-badge-logo', opts.abbr));
    const nm = el('div');
    nm.appendChild(el('h3', 'cp-name', opts.name));
    nm.appendChild(el('div', 'cp-handle', opts.handle));
    brand.appendChild(nm);
    head.appendChild(brand);

    const tag = el('span', `cp-source-tag${opts.tagClass ? ` ${opts.tagClass}` : ''}`, opts.tag);
    if (opts.tagId) tag.id = opts.tagId;
    head.appendChild(tag);
    card.appendChild(head);
    card.appendChild(opts.body);

    const foot = el('div', 'cp-foot');
    const pills = el('div', 'cp-pills');
    (opts.pills || []).forEach(([txt, extra]) => pills.appendChild(el('span', `cp-pill${extra ? ` ${extra}` : ''}`, txt)));
    foot.appendChild(pills);

    if (opts.url) {
      const link = el('a', 'cp-link');
      link.href = escapeUrl(opts.url);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.appendChild(el('span', '', opts.linkLabel));
      link.appendChild(svgIcon(ICONS.external, 14));
      foot.appendChild(link);
    }
    card.appendChild(foot);
    return card;
  };

  if (profilesGrid) {
    // 1. GitHub (hydrated live via public API when online)
    const ghBody = el('div', 'cp-mini-stats');
    const addMini = (id, val, lbl) => {
      const s = el('div', 'cp-mini-stat');
      const strong = el('strong', '', val);
      strong.id = id;
      s.appendChild(strong);
      s.appendChild(el('span', '', lbl));
      ghBody.appendChild(s);
    };
    addMini('gh-repos', '20', 'Public Repos');
    addMini('gh-stars', '16', 'Total Stars');
    addMini('gh-followers', '2', 'Followers');

    profilesGrid.appendChild(buildProfileCard({
      cls: 'gh',
      abbr: 'GH',
      name: 'GitHub',
      handle: '@Pushpendra51',
      tag: 'Snapshot · Jan 2027',
      tagId: 'gh-status-tag',
      body: ghBody,
      pills: [['Python', ''], ['MERN', ''], ['SQL / BI', '']],
      url: 'https://github.com/Pushpendra51',
      linkLabel: 'View GitHub'
    }));

    // 2. LeetCode (latest count and badge date from the current resume)
    const lcBody = el('div', 'cp-body');
    lcBody.classList.add('lc-body');
    lcBody.appendChild(buildRing(0, '150+', 'Solved'));
    const lcSummary = el('div', 'lc-summary');
    lcSummary.appendChild(el('strong', '', '50 Days Badge'));
    lcSummary.appendChild(el('span', '', 'Earned Oct 2026'));
    lcBody.appendChild(lcSummary);
    profilesGrid.appendChild(buildProfileCard({
      cls: 'lc',
      abbr: 'LC',
      name: 'LeetCode',
      handle: '@pushpendracse',
      tag: 'Resume · Oct 2026',
      body: lcBody,
      pills: [['50 Days Badge (Oct 2026)', 'gold'], ['150+ solved', '']],
      url: 'https://leetcode.com/u/pushpendracse/',
      linkLabel: 'View LeetCode'
    }));

    // 3. GeeksforGeeks (existing portfolio snapshot)
    const gfgBody = el('div', 'cp-body');
    gfgBody.appendChild(buildRing(0.42, '80', 'Solved'));
    gfgBody.appendChild(buildBars([
      ['Basic', 29, 36, 'fill-basic'],
      ['Easy', 33, 41, 'fill-easy'],
      ['Medium', 18, 23, 'fill-med']
    ]));
    profilesGrid.appendChild(buildProfileCard({
      cls: 'gfg',
      abbr: 'GFG',
      name: 'GeeksforGeeks',
      handle: '@thispushrwjv · Rank #142,948',
      tag: 'Portfolio Snapshot*',
      body: gfgBody,
      pills: [['C++', ''], ['Data Structures', '']],
      url: 'https://www.geeksforgeeks.org/profile/thispushrwjv',
      linkLabel: 'View GFG'
    }));

    // 4. HackerRank (URL not present in repo/CV — zero fabrication)
    const hrBody = el('div', 'cp-note', 'HackerRank profile URL and verified statistics were not found in the existing portfolio, resume, or GitHub profile. Add your exact HackerRank handle to activate this card.');
    profilesGrid.appendChild(buildProfileCard({
      cls: 'hr',
      abbr: 'HR',
      name: 'HackerRank',
      handle: 'Handle pending confirmation',
      tag: 'Pending URL',
      tagClass: 'pending',
      body: hrBody,
      pills: [['Awaiting link', '']]
    }));
  }

  /* ---------- Render Certifications ---------- */
  const certsGrid = document.getElementById('certs-grid');
  if (certsGrid) {
    CERTIFICATES.forEach((cert, idx) => {
      const card = el('article', 'cert-card reveal');
      const thumb = el('div', 'cert-thumb');
      const img = document.createElement('img');
      img.src = escapeUrl(cert.src);
      img.alt = `${cert.title} — ${cert.issuer}`;
      img.loading = 'lazy';
      thumb.appendChild(img);
      thumb.appendChild(el('span', 'cert-cat', cert.category));
      thumb.addEventListener('click', () => openLightbox(
        CERTIFICATES.map((c) => ({ src: c.src, alt: `${c.title} (${c.issuer}, ${c.date})` })),
        idx
      ));
      card.appendChild(thumb);

      const body = el('div', 'cert-body');
      body.appendChild(el('h3', 'cert-title', cert.title));
      body.appendChild(el('p', 'cert-issuer', cert.issuer));

      const meta = el('div', 'cert-meta');
      meta.appendChild(el('span', '', cert.date));
      const viewBtn = el('button', 'cert-view-btn', 'View ↗');
      viewBtn.type = 'button';
      viewBtn.addEventListener('click', () => openLightbox(
        CERTIFICATES.map((c) => ({ src: c.src, alt: `${c.title} (${c.issuer}, ${c.date})` })),
        idx
      ));
      meta.appendChild(viewBtn);
      body.appendChild(meta);

      card.appendChild(body);
      certsGrid.appendChild(card);
    });
  }

  /* ---------- Live GitHub API Hydration (public, no secrets, graceful fallback) ---------- */
  const hydrateGitHub = async () => {
    if (!navigator.onLine) return;
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/Pushpendra51'),
        fetch('https://api.github.com/users/Pushpendra51/repos?per_page=100')
      ]);
      if (!userRes.ok || !reposRes.ok) return;
      const user = await userRes.json();
      const repos = await reposRes.json();
      if (!Array.isArray(repos)) return;

      const totalStars = repos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0);
      const reposCount = Number(user.public_repos) || repos.length;
      const followers = Number(user.followers) ?? 0;

      const setTxt = (id, val) => {
        const node = document.getElementById(id);
        if (node) node.textContent = String(val);
      };
      setTxt('gh-repos', reposCount);
      setTxt('stat-repos', reposCount);
      setTxt('gh-stars', totalStars);
      setTxt('gh-followers', followers);

      const tag = document.getElementById('gh-status-tag');
      if (tag) {
        tag.textContent = 'Live · GitHub API';
        tag.classList.add('live');
      }
    } catch (e) {
      // Silently keep verified snapshot values if offline or rate-limited
    }
  };
  hydrateGitHub();

  /* ---------- Scroll Reveal Observer ---------- */
  const revealNodes = document.querySelectorAll('.reveal');
  const animateCount = (node) => {
    const target = Number(node.dataset.count);
    if (!Number.isInteger(target) || target <= 0) return;
    const duration = 850;
    let startTime = 0;
    const step = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      node.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    node.textContent = '0';
    window.requestAnimationFrame(step);
  };

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach((n) => n.classList.add('visible'));
  } else {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('.stat-value[data-count]').forEach(animateCount);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealNodes.forEach((n) => io.observe(n));
  }

  /* ---------- Contact Form (safe mailto compose) ---------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cn')?.value || '').trim().slice(0, 100);
      const email = (document.getElementById('ce')?.value || '').trim().slice(0, 150);
      const subject = (document.getElementById('cs')?.value || '').trim().slice(0, 160);
      const message = (document.getElementById('cm')?.value || '').trim().slice(0, 3000);

      if (!name || !email || !message) {
        showToast('Missing Fields', 'Please enter your name, email, and message.', 'warning');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
        return;
      }

      const body = `${message}\n\n— ${name} <${email}>`;
      const mailto = `mailto:this.pushpendra@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Opening Email Client', 'Your message is ready to send.', 'success');
      contactForm.reset();
    });
  }

  /* ---------- Copy Email ---------- */
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'this.pushpendra@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied';
        showToast('Email Copied', email, 'success');
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
      } catch (e) {
        showToast('Copy Manually', email, 'info');
      }
    });
  }

  /* ---------- Offline Banner ---------- */
  const offlineBanner = document.getElementById('offline-banner');
  if (offlineBanner) {
    const syncOnline = () => offlineBanner.classList.toggle('show', !navigator.onLine);
    window.addEventListener('offline', syncOnline);
    window.addEventListener('online', syncOnline);
    syncOnline();
  }

  /* ---------- Footer Year ---------- */
  const yr = document.getElementById('footer-year');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
