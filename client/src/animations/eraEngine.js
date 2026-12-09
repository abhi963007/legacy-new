import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';
import Swiper from 'swiper';
import { FreeMode, Mousewheel, Navigation } from 'swiper/modules';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);

const breakPoint = 992;
const durS = 0.4;
const durM = 0.8;
// The next section (.interior-w) is pulled up over the end of the amenities area by this much (100vh + 50rem).
// Tab stepping must finish before that overlap starts; the zoom/fade then runs while the next section rises.
const amenOverlapPx = () => {
  const el = document.querySelector('.amen-scroll-area + .section .interior-w');
  return el ? Math.abs(parseFloat(getComputedStyle(el).marginTop)) || window.innerHeight : window.innerHeight;
};
const durL = 1.2;
const stagger = 0.1;
const delayReveal = 0.3;

let easesRegistered = false;
function ensureEases() {
  if (easesRegistered) return;
  easesRegistered = true;
  CustomEase.create('InOut', '0.75,0,0.25,1');
  CustomEase.create('Out', '0.25,1,0.5,1');
  CustomEase.create('In', '0.5,0,0.75,0');
  CustomEase.create('Ease', '0.25,0.1,0.25,1');
  CustomEase.create('Write', '0.333,0,0.667,1');
  CustomEase.create('diveIn', '0.6,0,0,1');
  CustomEase.create('horScroll', '0.25,0,0.75,1');
  document.documentElement.style.setProperty('--_100svh', `${window.innerHeight}px`);
}

let lenis = null;
let lenisTicker = null;
let localLenisInstances = [];
let activeSplits = [];

export function initGlobalLenis() {
  ensureEases();
  if (lenis) return lenis;
  lenis = new Lenis({
    wrapper: window,
    duration: 1.2,
    smoothWheel: true,
    touchMultiplier: 2,
    easing: (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
    infinite: false,
  });
  // Ignore mobile address-bar resizes (a major source of jumps on phones)
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });
  lenis.on('scroll', ScrollTrigger.update);
  lenisTicker = (time) => lenis.raf(1000 * time);
  gsap.ticker.add(lenisTicker);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function scrollToTop() {
  window.scrollTo(0, 0);
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  if (lenis) lenis.scrollTo(0, { immediate: true });
}

export function lockScroll() {
  const sw = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--scrollbar-width', `${sw}px`);
  document.body.style.paddingRight = 'var(--scrollbar-width)';
  document.documentElement.style.overflow = 'hidden';
  if (lenis) lenis.stop();
}

export function unlockScroll() {
  document.documentElement.style.removeProperty('--scrollbar-width');
  document.body.style.paddingRight = '';
  document.documentElement.style.overflow = '';
  if (lenis) lenis.start();
}

function trackSplit(el, opts) {
  if (el._split) {
    try {
      el._split.revert();
    } catch {}
    el._split = null;
  }
  const split = new SplitText(el, opts);
  el._split = split;
  activeSplits.push({ el, split });
  return split;
}

function animateTextA(els, mode, delay) {
  const arr = gsap.utils.toArray(els);
  if (!arr.length) return;
  arr.forEach((el, idx) => {
    if (!el.textContent.trim()) return;
    if (!el._split) {
      trackSplit(el, { type: 'chars', tag: 'span', charsClass: 'split-char', smartWrap: true });
    }
    const offset = idx * stagger;
    switch (mode) {
      case 'reveal':
        gsap.fromTo(
          el._split.chars,
          { opacity: 0, rotateX: 90, x: '10rem', transformOrigin: 'center bottom' },
          { opacity: 1, rotateX: 0, x: '0rem', duration: durL, delay: (delay ?? delayReveal) + offset, stagger, ease: 'Out', overwrite: true }
        );
        break;
      case 'hide':
        gsap.to(el._split.chars, {
          opacity: 0,
          rotateX: -90,
          x: '-10rem',
          transformOrigin: 'center top',
          duration: durS,
          delay: delay ?? 0,
          stagger: 0.5 * stagger,
          ease: 'In',
          overwrite: true,
        });
        break;
      case 'initial':
        gsap.set(el._split.chars, { opacity: 0, rotateX: -90, x: '-10rem', transformOrigin: 'center top' });
        break;
    }
  });
}

function animateTextH(els, mode, delay) {
  const arr = gsap.utils.toArray(els);
  if (!arr.length) return;
  arr.forEach((el, idx) => {
    if (!el.textContent.trim()) return;
    if (!el._split) {
      trackSplit(el, { type: 'words,chars', tag: 'span', wordsClass: 'split-word', charsClass: 'split-char', smartWrap: true });
    }
    const offset = idx * stagger;
    switch (mode) {
      case 'reveal':
        gsap.fromTo(
          el._split.chars,
          { opacity: 0, yPercent: 50, rotateY: 90 },
          { opacity: 1, yPercent: 0, rotateY: 0, duration: durL, delay: (delay ?? delayReveal) + offset, stagger: 0.5 * stagger, ease: 'Out', overwrite: true }
        );
        break;
      case 'hide':
        gsap.to(el._split.chars, {
          opacity: 0,
          yPercent: -50,
          rotateY: -90,
          duration: durS,
          delay: delay ?? 0,
          stagger: 0.25 * stagger,
          ease: 'In',
          overwrite: true,
        });
        break;
      case 'initial':
        gsap.set(el._split.chars, { opacity: 0, yPercent: 50, rotateY: 90 });
        break;
    }
  });
}

function animateTextP(els, mode, delay) {
  const arr = gsap.utils.toArray(els);
  if (!arr.length) return;
  arr.forEach((el, idx) => {
    if (!el.textContent.trim()) return;
    if (!el._split) {
      trackSplit(el, { type: 'lines,words', tag: 'span', linesClass: 'split-line', wordsClass: 'split-word', mask: 'lines' });
      el.querySelectorAll('br').forEach((br) => {
        if (br.nextSibling?.nodeName !== 'BR') br.after(document.createElement('br'));
      });
    }
    const offset = idx * stagger;
    switch (mode) {
      case 'reveal':
        gsap.fromTo(
          el._split.lines,
          { yPercent: 110 },
          { yPercent: 0, duration: durL, delay: (delay ?? delayReveal) + offset, stagger, ease: 'Out', overwrite: true }
        );
        break;
      case 'hide':
        gsap.to(el._split.lines, {
          yPercent: -110,
          duration: durS,
          delay: delay ?? 0,
          stagger: 0.5 * stagger,
          ease: 'In',
          overwrite: true,
        });
        break;
      case 'initial':
        gsap.set(el._split.lines, { yPercent: 110 });
        break;
    }
  });
}

function animateCtn(els, mode, delay) {
  const arr = gsap.utils.toArray(els);
  if (!arr.length) return;
  const yStart = window.innerWidth >= breakPoint ? '3.333rem' : '11.54rem';
  switch (mode) {
    case 'reveal':
      gsap.fromTo(arr, { opacity: 0, y: yStart }, { opacity: 1, y: '0rem', duration: durL, delay: delay ?? delayReveal, stagger, ease: 'Out', overwrite: true });
      break;
    case 'hide':
      gsap.to(arr, { opacity: 0, y: '0rem', duration: durS, delay: delay ?? 0, stagger: 0.5 * stagger, ease: 'In', overwrite: true });
      break;
    case 'initial':
      gsap.set(arr, { opacity: 0, y: yStart });
      break;
  }
}

function animateLine(els, mode, delay) {
  const arr = gsap.utils.toArray(els);
  if (!arr.length) return;
  switch (mode) {
    case 'reveal':
      gsap.fromTo(arr, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: durL, delay: delay ?? delayReveal, stagger, ease: 'Out', overwrite: true });
      break;
    case 'hide':
      gsap.to(arr, { clipPath: 'inset(100% 0% 0% 0%)', duration: durS, delay: delay ?? 0, stagger: 0.5 * stagger, ease: 'In', overwrite: true });
      break;
    case 'initial':
      gsap.set(arr, { clipPath: 'inset(0% 0% 100% 0%)' });
      break;
  }
}

function animateSlide(els, mode, delay) {
  const arr = gsap.utils.toArray(els);
  if (!arr.length) return;
  const children = arr.map((el) => el.firstElementChild).filter(Boolean);
  switch (mode) {
    case 'reveal':
      gsap.fromTo(
        arr,
        { clipPath: 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: durL, delay: delay ?? delayReveal, ease: 'InOut', overwrite: true }
      );
      gsap.fromTo(children, { scale: 1.5, xPercent: 25 }, { scale: 1, xPercent: 0, duration: durL, delay: delay ?? delayReveal, ease: 'InOut', overwrite: true });
      break;
    case 'hide':
      gsap.fromTo(
        arr,
        { clipPath: 'polygon(0% 0%, 100% 0%, 125% 100%, 0% 100%)' },
        { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', duration: durL, delay: delay ?? 0, ease: 'InOut', overwrite: true }
      );
      gsap.to(children, { scale: 1.5, xPercent: -25, duration: durL, delay: delay ?? 0, ease: 'InOut', overwrite: true });
      break;
    case 'initial':
      gsap.set(arr, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(children, { scale: 1.5, xPercent: 25 });
      break;
  }
}

let preloaderState = 'idle'; // 'idle' | 'running' | 'done'
const preloaderCallbacks = [];

export function runPreloader(onReady) {
  ensureEases();
  initGlobalLenis();

  if (preloaderState === 'done') {
    if (onReady) onReady();
    return;
  }
  if (onReady) preloaderCallbacks.push(onReady);
  if (preloaderState === 'running') return;
  preloaderState = 'running';

  const notifyReady = () => {
    preloaderState = 'done';
    while (preloaderCallbacks.length) {
      const cb = preloaderCallbacks.shift();
      try { cb(); } catch {}
    }
  };

  let hasVisited = false;
  try {
    hasVisited = Boolean(sessionStorage.getItem('hasVisited'));
    sessionStorage.setItem('hasVisited', 'true');
  } catch {}

  const preloader = document.querySelector('[data-preloader]');
  const masterPreloader = document.querySelector('[data-master-preloader]');

  if (!preloader) {
    if (masterPreloader) masterPreloader.style.display = 'none';
    notifyReady();
    return;
  }

  const partsA = preloader.querySelectorAll('[data-part="a"]');
  const partsH = preloader.querySelectorAll('[data-part="h"]');
  const partsP = preloader.querySelectorAll('[data-part="p"]');
  const partsCtn = preloader.querySelectorAll('[data-part="ctn"]');
  const partsLine = preloader.querySelectorAll('[data-part="line"]');
  const bgA = preloader.querySelector('.preloader_bg_a');
  const bgDecor = preloader.querySelector('.preloader_bg_decor');
  const progressTracks = preloader.querySelectorAll('.preloader_progress_track');
  const ctn = preloader.querySelector('.preloader_ctn');
  const heroBgImg = document.querySelector('.hero-w_bg_master_img');

  const archWStart = window.innerWidth >= breakPoint ? '24vw' : '40vw';
  const archWMid = window.innerWidth >= breakPoint ? '36vw' : '50vw';
  const heroScale = window.innerWidth >= breakPoint ? 0.75 : 1.15;

  setTimeout(scrollToTop, 100);
  lockScroll();
  if (heroBgImg) gsap.set(heroBgImg, { scale: heroScale, transformOrigin: 'center top' });
  if (masterPreloader) masterPreloader.style.display = 'none';

  if (hasVisited) {
    gsap
      .timeline()
      .set(preloader, { '--arch-w': archWStart, '--arch-y': '104vh', display: 'block' })
      .set(ctn, { display: 'none' })
      .fromTo(bgA, { opacity: 0 }, { opacity: 0.05, duration: durL, ease: 'Out' })
      .fromTo(bgDecor, { opacity: 0 }, { opacity: 1, duration: durL, ease: 'Out' }, '<')
      .fromTo(preloader, { '--arch-w': archWStart, '--arch-y': '104vh' }, { '--arch-w': archWMid, '--arch-y': '15vh', duration: 1.25 * durL, ease: 'InOut' }, '<')
      .to(preloader, { '--arch-w': '125', '--arch-y': '-100vh', duration: 2 * durL, ease: 'diveIn' }, '<90%')
      .add(() => {
        if (heroBgImg) gsap.fromTo(heroBgImg, { scale: heroScale }, { scale: 1, duration: 1.25 * durL, ease: 'InOut' });
      }, '<')
      .add(() => {
        notifyReady();
      }, '<25%')
      .add(() => {
        unlockScroll();
        gsap.set(preloader, { display: 'none' });
      });
  } else {
    CustomEase.create(
      'loaderEase',
      'M0,0,C0,0,0.13,0.34,0.238,0.442,0.305,0.506,0.322,0.514,0.396,0.54,0.478,0.568,0.468,0.56,0.522,0.584,0.572,0.606,0.61,0.719,0.714,0.826,0.798,0.912,1,1,1,1'
    );

    gsap
      .timeline()
      .set(preloader, { '--arch-w': archWStart, '--arch-y': '104vh', display: 'block' })
      .add(() => {
        animateTextA(partsA, 'reveal');
        animateTextH(partsH, 'reveal');
        animateTextP(partsP, 'reveal');
        animateCtn(partsCtn, 'reveal', durS);
        animateLine(partsLine, 'reveal');
      })
      .to({}, { duration: durL })
      .fromTo(bgA, { opacity: 0 }, { opacity: 0.05, duration: durL, ease: 'Out' })
      .fromTo(bgDecor, { opacity: 0 }, { opacity: 1, duration: durL, ease: 'Out' }, '<')
      .fromTo(progressTracks, { yPercent: -100 }, { yPercent: 0, duration: 4, ease: 'loaderEase' })
      .fromTo(preloader, { '--arch-w': archWStart, '--arch-y': '104vh' }, { '--arch-w': archWMid, '--arch-y': '15vh', duration: 1.25 * durL, ease: 'InOut' })
      .to(preloader, { '--arch-w': '125', '--arch-y': '-100vh', duration: 2 * durL, ease: 'diveIn' }, '<90%')
      .add(() => {
        if (heroBgImg) gsap.fromTo(heroBgImg, { scale: heroScale }, { scale: 1, duration: 1.25 * durL, ease: 'InOut' });
      }, '<')
      .add(() => {
        notifyReady();
      }, '<25%')
      .add(() => {
        unlockScroll();
        gsap.set(preloader, { display: 'none' });
      });
  }
}

export function mountPageAnimations() {
  ensureEases();
  initGlobalLenis();

  const ac = new AbortController();
  const { signal } = ac;
  const intervals = [];
  const observers = [];
  const lottieInstances = [];
  const swiperInstances = [];
  const mmInstances = [];
  const tickers = [];
  const cleanupFns = [];
  const lenisCallbacks = [];

  // 1. Local Lenis
  document.querySelectorAll('[data-lenis-scroll]').forEach((el) => {
    const inst = new Lenis({
      wrapper: el,
      duration: 0.6,
      smoothWheel: true,
      touchMultiplier: 2,
      easing: (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
      infinite: false,
    });
    const tick = (t) => inst.raf(1000 * t);
    gsap.ticker.add(tick);
    inst._ticker = tick;
    localLenisInstances.push(inst);
  });

  // 2. Theme change on scroll
  const themedEls = document.querySelectorAll('[data-theme]');
  if (themedEls.length) {
    const bindTheme = (bgEl, addCls, removeCls) => {
      if (getComputedStyle(bgEl).display === 'none') return;
      const rect = bgEl.getBoundingClientRect();
      themedEls.forEach((tEl) => {
        const tRect = tEl.getBoundingClientRect();
        const cx = tRect.left + tRect.width / 2;
        if (cx < rect.left || cx > rect.right) return;
        ScrollTrigger.create({
          trigger: bgEl,
          start: () => `top top+=${tRect.top + tRect.height / 2}`,
          end: () => `bottom top+=${tRect.top + tRect.height / 2}`,
          onEnter: () => {
            tEl.classList.add(addCls);
            tEl.classList.remove(...removeCls);
          },
          onEnterBack: () => {
            tEl.classList.add(addCls);
            tEl.classList.remove(...removeCls);
          },
        });
      });
    };
    document.querySelectorAll('[data-bg="color"]').forEach((e) => bindTheme(e, 'theme_on-color', ['theme_on-light', 'theme_on-dark']));
    document.querySelectorAll('[data-bg="light"]').forEach((e) => bindTheme(e, 'theme_on-light', ['theme_on-dark', 'theme_on-color']));
    document.querySelectorAll('[data-bg="dark"]').forEach((e) => bindTheme(e, 'theme_on-dark', ['theme_on-light', 'theme_on-color']));
  }

  // 2b. Header/nav colour over flowers: switch dark text to white wherever it sits on opaque flower pixels
  (function flowerAwareTheme() {
    const themed = Array.from(document.querySelectorAll('[data-theme]'));
    const vids = Array.from(document.querySelectorAll('.flower video'));
    if (!themed.length || !vids.length) return;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 1;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    const alphaAt = (video, px, py) => {
      const box = video.parentElement; // .flower (carries rotate/flip + parallax transform)
      if (!box || video.readyState < 2 || !video.videoWidth) return 0;
      const r = box.getBoundingClientRect();
      if (px < r.left || px > r.right || py < r.top || py > r.bottom) return 0;
      const m = new DOMMatrix(getComputedStyle(box).transform);
      const det = m.a * m.d - m.b * m.c || 1;
      const dx = px - (r.left + r.width / 2);
      const dy = py - (r.top + r.height / 2);
      // inverse of the linear part (rotation/flip) -> local coordinates inside the flower box
      const lx = (m.d * dx - m.c * dy) / det + box.offsetWidth / 2;
      const ly = (-m.b * dx + m.a * dy) / det + box.offsetHeight / 2;
      if (lx < 0 || ly < 0 || lx > box.offsetWidth || ly > box.offsetHeight) return 0;
      try {
        ctx.clearRect(0, 0, 1, 1);
        ctx.drawImage(video, (lx / box.offsetWidth) * video.videoWidth, (ly / box.offsetHeight) * video.videoHeight, 1, 1, 0, 0, 1, 1);
        return ctx.getImageData(0, 0, 1, 1).data[3];
      } catch { return 0; }
    };
    let last = 0;
    const tick = (time) => {
      if (time - last < 0.09) return; // ~11 checks/s is plenty and keeps scrolling cheap
      last = time;
      const live = vids.filter((v) => {
        const b = v.parentElement.getBoundingClientRect();
        return b.bottom > 0 && b.top < window.innerHeight && !v.paused;
      });
      themed.forEach((el) => {
        let over = false;
        if (live.length) {
          const r = el.getBoundingClientRect();
          if (r.width && r.bottom > 0 && r.top < window.innerHeight) {
            const pts = [[.15, .2], [.5, .2], [.85, .2], [.15, .8], [.5, .8], [.85, .8], [.5, .5]];
            let hits = 0;
            for (const v of live) {
              for (const [fx, fy] of pts) if (alphaAt(v, r.left + r.width * fx, r.top + r.height * fy) > 90) hits++;
            }
            over = hits >= 2;
          }
        }
        if (over !== el._overFlower) {
          el._overFlower = over;
          el.classList.toggle('theme_over-flower', over);
        }
      });
    };
    gsap.ticker.add(tick);
    tickers.push(tick);
    cleanupFns.push(() => themed.forEach((el) => { el._overFlower = false; el.classList.remove('theme_over-flower'); }));
  })();

  // 3. Snap sections
  const snapMM = gsap.matchMedia();
  mmInstances.push(snapMM);
  snapMM.add(`(min-width: ${breakPoint}px)`, () => {
    const snapEls = gsap.utils.toArray('[data-snap]');
    if (!snapEls.length || !lenis) return;
    let timer = null;
    const trySnap = () => {
      // Wait until Lenis inertia has fully settled; never fight the user's scroll
      if (!lenis || lenis.isScrolling || Math.abs(lenis.velocity) > 0.05) {
        timer = setTimeout(trySnap, 160);
        return;
      }
      const vh = window.innerHeight;
      let target = null;
      let maxRatio = 0;
      snapEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const ratio = (Math.min(rect.bottom, vh) - Math.max(rect.top, 0)) / Math.min(el.offsetHeight, vh);
        if (ratio > 0.6 && ratio > maxRatio) {
          maxRatio = ratio;
          target = el;
        }
      });
      // Skip the snap if the section is already (almost) aligned
      if (target && Math.abs(target.getBoundingClientRect().top) > 4) {
        lenis.scrollTo(target, { duration: durL, easing: gsap.parseEase('Ease') });
      }
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(trySnap, 220);
    };
    lenis.on('scroll', onScroll);
    lenisCallbacks.push(onScroll);
    return () => {
      clearTimeout(timer);
      if (lenis) lenis.off('scroll', onScroll);
    };
  });

  // 4. Play/Pause videos on scroll
  gsap.utils.toArray('[data-video-playpause]').forEach((wrap) => {
    const videos = wrap.querySelectorAll('.video');
    if (!videos.length) return;
    videos.forEach((v) => {
      if (v.readyState > 0) v.currentTime = 0;
    });
    ScrollTrigger.create({
      trigger: wrap,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => videos.forEach((v) => v.play().catch(() => {})),
      onEnterBack: () => videos.forEach((v) => v.play().catch(() => {})),
      onLeave: () => videos.forEach((v) => v.pause()),
      onLeaveBack: () => videos.forEach((v) => v.pause()),
    });
  });

  // 5. Other utilities
  const refreshTrigger = document.querySelector('[data-scroll-trigger="refresh"]');
  if (refreshTrigger) {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) ScrollTrigger.refresh();
    });
    io.observe(refreshTrigger);
    observers.push(io);
  }
  const locPathMM = gsap.matchMedia();
  mmInstances.push(locPathMM);
  locPathMM.add(`(max-width: ${breakPoint - 1}px)`, () => {
    const lp = document.querySelector('.loc-path-s_path');
    if (lp) lp.scrollLeft = (lp.scrollWidth - lp.clientWidth) / 2;
  });

  if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) {
    document.querySelectorAll('source[src$=".webm"]').forEach((s) => s.remove());
    document.querySelectorAll('video').forEach((v) => {
      if (v.closest('.hero-w') || v.closest('.cta-w')) return;
      v.load(); // re-resolve to the mp4 source; playback is driven by ScrollTrigger
    });
  }

  // 6. Fit text
  function fitText() {
    document.querySelectorAll('[data-fit-text]').forEach((el) => {
      el.style.whiteSpace = 'nowrap';
      el.style.fontSize = '';
      el.style.width = 'max-content';
      const pw = el.parentElement.clientWidth;
      const ew = el.offsetWidth;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      el.style.width = '';
      if (ew > 0) el.style.fontSize = fs * (pw / ew) + 'px';
    });
  }
  fitText();
  let fitRaf = 0;
  let lastFitW = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastFitW) return;
    lastFitW = window.innerWidth;
    cancelAnimationFrame(fitRaf);
    fitRaf = requestAnimationFrame(fitText);
  }, { signal });

  // Lazy images change layout height after load -> refresh trigger positions once things settle
  let imgRefreshTimer = null;
  const queueRefresh = () => {
    clearTimeout(imgRefreshTimer);
    imgRefreshTimer = setTimeout(function tryRefresh() {
      if (lenis && lenis.isScrolling) { imgRefreshTimer = setTimeout(tryRefresh, 300); return; }
      ScrollTrigger.refresh();
    }, 300);
  };
  document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') queueRefresh(); }, { capture: true, signal });

  // 7. Scroll reveal first-only marker
  const revealFirstEls = document.querySelectorAll('[data-reveal-first]');
  if (revealFirstEls.length) {
    const groups = new Map();
    revealFirstEls.forEach((el) => {
      const p = el.parentElement;
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(el);
    });
    groups.forEach((items) => {
      items.slice(1).forEach((el) => {
        el.querySelectorAll('[data-scroll-reveal]').forEach((child) => child.removeAttribute('data-scroll-reveal'));
      });
    });
  }

  // 8. Transition flow (Hero, Circular text, Loc info, Horizontal scroll, Map, Amen, Arch, Footer, Lot)
  const heroScrollArea = document.querySelector('.hero-scroll-area');
  if (heroScrollArea) {
    const heroS = heroScrollArea.querySelector('.hero-s');
    const isMob = window.innerWidth < breakPoint;
    const heroBg = heroScrollArea.querySelector('.hero-w_bg');
    const heroImg = heroBg?.querySelector('.img');
    const setupHeroScroll = () => {
      if (!heroBg) return;
      const h = heroBg.offsetHeight;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: heroScrollArea, start: 'top top', end: 'bottom bottom', scrub: true },
      });
      if (!isMob && heroS) {
        tl.fromTo(heroS, { y: 0 }, { y: -(1.25 * h - window.innerHeight), ease: 'Ease', duration: 0.6 }).fromTo(
          heroBg,
          { y: 0 },
          { y: -(h - window.innerHeight), ease: 'Ease', duration: 0.6 },
          '<'
        );
      }
      tl.fromTo(
        heroBg,
        { scale: 1, translateZ: 10, transformOrigin: '50% 75%' },
        { scale: 2, translateZ: 10, ease: 'In', duration: 0.6 },
        isMob ? '>' : '-=0.2'
      );
    };
    if (heroImg && !heroImg.complete) {
      heroImg.addEventListener('load', setupHeroScroll, { once: true, signal });
    } else {
      setupHeroScroll();
    }
  }

  const benefitsIntro = document.querySelector('.benefits-intro-w');
  if (benefitsIntro) {
    const circleTexts = benefitsIntro.querySelectorAll('[data-circle-text]');
    gsap
      .timeline({ scrollTrigger: { trigger: benefitsIntro, start: 'top bottom', end: 'bottom top', scrub: true } })
      .fromTo(circleTexts, { wordSpacing: '0rem' }, { wordSpacing: '10rem', ease: 'none' });
  }

  const locInfoW = document.querySelector('.loc-info-w');
  if (locInfoW) {
    const locInfoS = locInfoW.querySelector('.loc-info-s');
    const pEls = locInfoW.querySelectorAll('[data-part="p"]');
    const ctnEls = locInfoW.querySelectorAll('[data-part="ctn"]');
    animateTextP(pEls, 'initial');
    animateCtn(ctnEls, 'initial');
    gsap
      .timeline({
        scrollTrigger: {
          trigger: locInfoW,
          start: 'top 30%',
          end: 'bottom bottom',
          scrub: 0.5,
          onEnter: () => {
            animateTextP(pEls, 'reveal', 0.1);
            animateCtn(ctnEls, 'reveal', 0.1);
          },
          onLeaveBack: () => {
            animateTextP(pEls, 'hide', 0);
            animateCtn(ctnEls, 'hide', 0);
          },
        },
      })
      .fromTo(locInfoS, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, ease: 'none' }, 0);
  }

  const locScrollArea = document.querySelector('.loc-scroll-area');
  if (locScrollArea) {
    const mm = gsap.matchMedia();
    mmInstances.push(mm);
    mm.add(`(min-width: ${breakPoint}px)`, () => {
      const track = locScrollArea.querySelector('.loc-scroll-area_track');
      const dist = track.scrollWidth - locScrollArea.offsetWidth;
      locScrollArea.style.height = `${track.scrollWidth}px`;
      ScrollTrigger.refresh();
      const tween = gsap.to(track, {
        x: -dist,
        ease: 'horScroll',
        scrollTrigger: { trigger: locScrollArea, start: '2.5% top', end: '97.5% bottom', scrub: 0.25 },
      });
      locScrollArea._horizontalTween = tween;

      const titleLines = locScrollArea.querySelectorAll('.loc-intro-s_title_line');
      gsap.fromTo(
        titleLines,
        { xPercent: gsap.utils.wrap([-5, 25, -15]) },
        { xPercent: gsap.utils.wrap([5, -25, 25]), ease: 'none', scrollTrigger: { trigger: locScrollArea, start: 'top top', end: 'bottom bottom', scrub: 0.25 } }
      );
      const flowerIntro = locScrollArea.querySelector('.flower.loc-intro');
      if (flowerIntro) {
        gsap.fromTo(flowerIntro, { xPercent: 0 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: locScrollArea, start: 'top top', end: 'bottom bottom', scrub: 0.25 } });
      }
    });
  }

  const locPathImg = document.querySelector('.img.loc-path');
  if (locPathImg) {
    const hor = locPathImg.closest('[data-scroll-horizontal]');
    gsap.fromTo(
      locPathImg,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 2 * durL,
        ease: 'Out',
        delay: durM,
        scrollTrigger: {
          trigger: locPathImg,
          containerAnimation: hor?._horizontalTween,
          start: hor ? 'left bottom' : 'top bottom',
          once: true,
        },
      }
    );
  }

  const locW = document.querySelector('.loc-w');
  if (locW) {
    const locBgImg = locW.querySelector('.loc-w_bg_img');
    if (locBgImg) {
      gsap.from(locBgImg, {
        scale: 1.15,
        transformOrigin: 'center bottom',
        ease: 'Ease',
        scrollTrigger: { trigger: locW, start: 'top bottom', end: 'bottom bottom', scrub: 0.25 },
      });
    }
  }

  const amenScrollArea = document.querySelector('.amen-scroll-area');
  if (amenScrollArea) {
    const amenW = amenScrollArea.querySelector('.amen-w');
    const amenCms = amenScrollArea.querySelector('.amen-cms');
    // The pinned screen first steps through every amenity tab (see "23b"), then zooms/fades out.
    gsap
      .timeline({
        scrollTrigger: {
          trigger: amenScrollArea,
          start: () => `bottom-=${Math.round(amenOverlapPx())} bottom`,
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(amenCms, { scale: 1 }, { scale: 2, ease: 'In' })
      .fromTo(amenW, { opacity: 1 }, { opacity: 0, ease: 'In' }, '<');
  }

  const archScrollArea = document.querySelector('.arch-scroll-area');
  if (archScrollArea) {
    const mm = gsap.matchMedia();
    mmInstances.push(mm);
    mm.add(`(min-width: ${breakPoint}px)`, () => {
      const introS = archScrollArea.querySelector('.arch-intro-s');
      const bgL = introS.querySelector('.arch-intro-s_bg_l');
      const bgR = introS.querySelector('.arch-intro-s_bg_r');
      const flL = introS.querySelector('.flower.arch-intro-l');
      const flR = introS.querySelector('.flower.arch-intro-r');
      const archW = archScrollArea.querySelector('.arch-w');
      const bgImg = archW.querySelector('.img');
      const txtH = archW.querySelector('[data-text="h"]');
      const txtP = archW.querySelector('[data-text="p"]');

      gsap
        .timeline({ scrollTrigger: { trigger: introS, start: 'top bottom', end: '200% top', scrub: true } })
        .fromTo(
          bgL,
          { clipPath: 'polygon(0% 0%, 0% 100%, 44.444% 100%, 44.444% 36.111%, 98.889% 36.111%, 98.889% 99.074%, 44.444% 99.074%, 1.111% 100%, 100% 100%, 100% 0%)' },
          { clipPath: 'polygon(0% 0%, 0% 100%, 44.444% 100%, 44.444% 18.519%, 98.889% 18.519%, 98.889% 81.481%, 44.444% 81.481%, 1.111% 100%, 100% 100%, 100% 0%)', ease: 'none', duration: 0.5 }
        )
        .fromTo(
          bgR,
          { clipPath: 'polygon(0% 0%, 0% 100%, 1.111% 100%, 1.111% 0.926%, 55.556% 0.926%, 55.556% 63.889%, 1.111% 63.889%, 1.111% 100%, 100% 100%, 100% 0%)' },
          { clipPath: 'polygon(0% 0%, 0% 100%, 1.111% 100%, 1.111% 18.519%, 55.556% 18.519%, 55.556% 81.481%, 1.111% 81.481%, 1.111% 100%, 100% 100%, 100% 0%)', ease: 'none', duration: 0.5 },
          '<'
        )
        .to(bgL, { clipPath: 'polygon(0% 0%, 0% 100%, 44.444% 100%, 44.444% 18.519%, 100% 18.519%, 100% 81.481%, 44.444% 81.481%, 1.111% 100%, 100% 100%, 100% 0%)', ease: 'none', duration: 0.1 })
        .to(bgR, { clipPath: 'polygon(0% 0%, 0% 100%, 0% 100%, 0% 18.519%, 55.556% 18.519%, 55.556% 81.481%, 0% 81.481%, 0% 100%, 100% 100%, 100% 0%)', ease: 'none', duration: 0.1 }, '<')
        .fromTo(introS, { scale: 1 }, { scale: 1.84, ease: 'InOut', duration: 0.4 })
        .to(flL, { scale: 1.84, xPercent: -50, ease: 'InOut', duration: 0.4 }, '<')
        .to(flR, { scale: 1.84, xPercent: 50, ease: 'InOut', duration: 0.4 }, '<')
        .fromTo(archW, { scale: 0.75, transformOrigin: 'center top' }, { scale: 1, ease: 'InOut', duration: 0.4 }, '<');

      animateTextH(txtH, 'initial');
      animateTextP(txtP, 'initial');
      ScrollTrigger.create({
        trigger: archScrollArea,
        start: '30% top',
        onEnter: () => {
          animateTextH(txtH, 'reveal', 0);
          animateTextP(txtP, 'reveal', durS);
        },
        onLeaveBack: () => {
          animateTextH(txtH, 'hide', 0);
          animateTextP(txtP, 'hide', 0);
        },
      });
      if (bgImg) {
        gsap.to(bgImg, { yPercent: 25, ease: 'none', scrollTrigger: { trigger: archScrollArea, start: '55% top', end: 'bottom top', scrub: true } });
      }
    });
  }

  const footerW = document.querySelector('.footer-w');
  if (footerW) {
    const clipTarget = document.querySelector('[data-footer-clip]');
    const footerS = footerW.querySelector('.footer-s');
    const txtH = footerW.querySelectorAll('[data-text="h"]');
    const txtP = footerW.querySelectorAll('[data-text="p"]');
    const txtCtn = footerW.querySelectorAll('[data-text="ctn"]');
    const targetClip = window.innerWidth >= breakPoint ? 'inset(8% 22% 8% 22%)' : 'inset(4% 32% 4% 32%)';
    animateTextH(txtH, 'initial');
    animateTextP(txtP, 'initial');
    animateCtn(txtCtn, 'initial');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footerW,
        start: 'top 60%',
        end: 'bottom bottom',
        scrub: 0.5,
        onEnter: () => {
          animateTextH(txtH, 'reveal', 0.1);
          animateTextP(txtP, 'reveal', 0.1);
          animateCtn(txtCtn, 'reveal', 0.1);
        },
        onLeaveBack: () => {
          animateTextH(txtH, 'hide', 0);
          animateTextP(txtP, 'hide', 0);
          animateCtn(txtCtn, 'hide', 0);
        },
      },
    });
    if (clipTarget) tl.fromTo(clipTarget, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: targetClip, ease: 'none' }, 0);
    if (footerS) tl.fromTo(footerS, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, ease: 'none' }, 0);
    const sDown = document.querySelector('.s-down');
    if (sDown) {
      gsap.to(sDown, { opacity: 0, ease: 'InOut', scrollTrigger: { trigger: footerW, start: 'top bottom', end: 'center bottom', scrub: true } });
    }
  }

  const lotW = document.querySelector('.lot-w');
  if (lotW) {
    const header = lotW.querySelector('.lot-s_info_header');
    const line = lotW.querySelector('.lot-s_info_line');
    ScrollTrigger.create({
      trigger: lotW,
      start: '100px top',
      onEnter: () => {
        header?.classList.remove('is-top');
        line?.classList.remove('is-top');
      },
      onLeaveBack: () => {
        header?.classList.add('is-top');
        line?.classList.add('is-top');
      },
    });
  }

  // 9. Parallax
  const isMobView = () => window.innerWidth < breakPoint;
  gsap.utils.toArray('[data-parallax="img"]').forEach((el) => {
    const w = el.closest('[data-parallax="w"]');
    if (!w) return;
    if ((isMobView() && w.dataset.mob === 'off') || (!isMobView() && w.dataset.desk === 'off')) return;
    gsap.fromTo(el, { yPercent: -15, translateZ: 10 }, { yPercent: 15, translateZ: 10, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', scrub: 0.5 } });
  });
  gsap.utils.toArray('[data-parallax="img-out"]').forEach((el) => {
    const w = el.closest('[data-parallax="w"]');
    if (!w) return;
    if ((isMobView() && w.dataset.mob === 'off') || (!isMobView() && w.dataset.desk === 'off')) return;
    gsap.fromTo(el, { yPercent: 0, translateZ: 10 }, { yPercent: 20, translateZ: 10, ease: 'none', scrollTrigger: { trigger: w, start: 'bottom bottom', end: 'bottom top', scrub: 0.5 } });
  });
  gsap.utils.toArray('[data-parallax="img-in"]').forEach((el) => {
    const w = el.closest('[data-parallax="w"]');
    if (!w) return;
    if ((isMobView() && w.dataset.mob === 'off') || (!isMobView() && w.dataset.desk === 'off')) return;
    gsap.fromTo(el, { yPercent: -20, translateZ: 10 }, { yPercent: 0, translateZ: 10, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  });
  gsap.utils.toArray('[data-parallax="ctn-down"]').forEach((el) => {
    if ((isMobView() && el.dataset.mob === 'off') || (!isMobView() && el.dataset.desk === 'off')) return;
    gsap.fromTo(el, { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: el, start: 'top 125%', end: 'bottom -25%', scrub: 0.5 } });
  });
  gsap.utils.toArray('[data-parallax="ctn-up"]').forEach((el) => {
    if ((isMobView() && el.dataset.mob === 'off') || (!isMobView() && el.dataset.desk === 'off')) return;
    gsap.fromTo(el, { yPercent: 10 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top 125%', end: 'bottom -25%', scrub: 0.5 } });
  });

  // 10. Scroll elements reveal
  const bindRevealGroup = (type, animFn) => {
    const els = document.querySelectorAll(`[data-scroll-reveal="${type}"]`);
    if (!els.length) return;
    const map = new Map();
    els.forEach((el) => {
      const trig = el.closest('[data-scroll-reveal="w"]') || el;
      if (!map.has(trig)) map.set(trig, { trigger: trig, items: [] });
      map.get(trig).items.push(el);
    });
    map.forEach(({ trigger, items }) => {
      gsap.set(items, { visibility: 'visible' });
      const hor = trigger.closest('[data-scroll-horizontal]');
      ScrollTrigger.create({
        trigger,
        containerAnimation: hor?._horizontalTween,
        start: hor ? 'left bottom' : 'top bottom',
        once: true,
        onEnter: () => animFn(items, 'reveal'),
      });
      animFn(items, 'initial');
    });
  };
  bindRevealGroup('a', animateTextA);
  bindRevealGroup('h', animateTextH);
  bindRevealGroup('p', animateTextP);
  bindRevealGroup('ctn', animateCtn);
  bindRevealGroup('line', animateLine);
  bindRevealGroup('slide', animateSlide);

  // 11. Magnetic buttons
  const magMM = gsap.matchMedia();
  mmInstances.push(magMM);
  magMM.add(`(min-width: ${breakPoint}px)`, () => {
    const resetEl = (el, immediate) => {
      gsap.killTweensOf(el);
      (immediate ? gsap.set : gsap.to)(el, {
        x: 0,
        y: 0,
        force3D: true,
        clearProps: 'all',
        ...(!immediate && { ease: 'elastic.out(1, 0.3)', duration: 1.6 }),
      });
    };
    document.querySelectorAll('[data-magnetic-btn]').forEach((btn) => {
      const inners = btn.querySelectorAll('[data-magnetic-inner]');
      btn.addEventListener('mouseenter', () => {
        resetEl(btn, true);
        inners.forEach((i) => resetEl(i, true));
      }, { signal });
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const str = parseFloat(btn.dataset.magneticStrength) || 25;
        const strIn = parseFloat(btn.dataset.magneticStrengthInner) || str;
        const x = ((e.clientX - rect.left) / btn.offsetWidth - 0.5) * (str / 16);
        const y = ((e.clientY - rect.top) / btn.offsetHeight - 0.5) * (str / 16);
        gsap.to(btn, { x: x + 'em', y: y + 'em', force3D: true, ease: 'power4.out', duration: 1.6 });
        inners.forEach((i) => {
          gsap.to(i, {
            x: ((e.clientX - rect.left) / btn.offsetWidth - 0.5) * (strIn / 16) + 'em',
            y: ((e.clientY - rect.top) / btn.offsetHeight - 0.5) * (strIn / 16) + 'em',
            force3D: true,
            ease: 'power4.out',
            duration: 2,
          });
        });
      }, { signal });
      btn.addEventListener('mouseleave', () => {
        resetEl(btn, false);
        inners.forEach((i) => resetEl(i, false));
      }, { signal });
    });
  });

  // 12. Nav item hover
  document.querySelectorAll('[hover-nav-item]').forEach((el) => {
    const texts = el.querySelectorAll('[hover="text"]');
    if (texts.length < 2) return;
    const s1 = trackSplit(texts[0], { type: 'words,chars', tag: 'span', smartWrap: true, wordsClass: 'split-word', charsClass: 'split-char', mask: 'words' });
    const s2 = trackSplit(texts[1], { type: 'words,chars', tag: 'span', smartWrap: true, wordsClass: 'split-word', charsClass: 'split-char', mask: 'words' });
    gsap.set(s2.chars, { yPercent: 100, opacity: 0 });
    const horizStagger = (max) => (idx, _t, arr) => {
      const xs = arr.map((c) => c.getBoundingClientRect().left);
      const min = Math.min(...xs);
      const span = Math.max(...xs) - min || 1;
      return ((xs[idx] - min) / span) * max;
    };
    const trigger = el.closest('[hover-nav-item-trigger]') || el;
    trigger.addEventListener('mouseenter', () => {
      gsap.fromTo(s1.chars, { opacity: 1, yPercent: 0 }, { opacity: 0, yPercent: -100, duration: durM, ease: 'Ease', stagger: horizStagger(2 * stagger), overwrite: true, force3D: true });
      gsap.fromTo(s2.chars, { yPercent: 100, opacity: 0 }, { opacity: 1, yPercent: 0, duration: durM, ease: 'Ease', stagger: horizStagger(2 * stagger), overwrite: true, force3D: true });
    }, { signal });
    trigger.addEventListener('mouseleave', () => {
      gsap.to(s1.chars, { opacity: 1, yPercent: 0, duration: durM, ease: 'Ease', stagger: horizStagger(2 * stagger), overwrite: true, force3D: true });
      gsap.to(s2.chars, { opacity: 0, yPercent: 100, duration: durM, ease: 'Ease', stagger: horizStagger(2 * stagger), overwrite: true, force3D: true });
    }, { signal });
  });

  // 13. Link hover
  document.querySelectorAll('[hover-link]').forEach((el) => {
    const texts = el.querySelectorAll('[hover="text"]');
    if (texts.length < 2) return;
    const s1 = trackSplit(texts[0], { type: 'lines,words,chars', tag: 'span', linesClass: 'split-line', wordsClass: 'split-word', charsClass: 'split-char', smartWrap: true });
    const s2 = trackSplit(texts[1], { type: 'words,chars', tag: 'span', wordsClass: 'split-word', charsClass: 'split-char', smartWrap: true });
    const lines = s1.lines.map((ln) => {
      const span = document.createElement('span');
      span.classList.add('link_line');
      ln.appendChild(span);
      return span;
    });
    gsap.set(lines, { scaleX: 1, transformOrigin: 'right center' });
    gsap.set(s2.chars, { opacity: 0, x: '-0.4em', yPercent: 25, rotateY: 90 });
    const trigger = el.closest('[hover-link-trigger]') || el;
    trigger.addEventListener('mouseenter', () => {
      gsap.fromTo(s1.chars, { opacity: 1, x: '0em', yPercent: 0, rotateY: 0 }, { opacity: 0, x: '0.4em', yPercent: -25, rotateY: -90, duration: durM, ease: 'Out', stagger: stagger / 4, overwrite: true, force3D: true });
      gsap.fromTo(s2.chars, { opacity: 0, x: '-0.4em', yPercent: 25, rotateY: 90 }, { opacity: 1, x: '0em', yPercent: 0, rotateY: 0, duration: durM, ease: 'Out', delay: 0.2, stagger: stagger / 4, overwrite: true, force3D: true });
      gsap.fromTo(lines, { scaleX: 1, transformOrigin: 'right center' }, { scaleX: 0, duration: durM, ease: 'Out', stagger, overwrite: true });
    }, { signal });
    trigger.addEventListener('mouseleave', () => {
      gsap.to(s1.chars, { opacity: 1, x: '0em', yPercent: 0, rotateY: 0, duration: durM, ease: 'Out', delay: 0.2, stagger: stagger / 4, overwrite: true, force3D: true });
      gsap.to(s2.chars, { opacity: 0, x: '-0.4em', yPercent: 25, rotateY: 90, duration: durM, ease: 'Out', stagger: stagger / 4, overwrite: true, force3D: true });
      gsap.to(lines, { scaleX: 1, transformOrigin: 'left center', duration: durM, ease: 'Out', stagger, overwrite: true });
    }, { signal });
  });

  // 14. Circle button hover
  document.querySelectorAll('[hover-btn-circle]').forEach((el) => {
    const arcs = el.querySelectorAll('[data-arc]');
    if (!arcs.length) return;
    const circum = 2 * Math.PI * 103.5;
    const dash = 0.0417 * circum;
    gsap.set(arcs, { strokeDasharray: `${dash} ${circum}` });
    const tl = gsap.timeline({ paused: true }).to(arcs, { strokeDasharray: `${circum / 2} ${circum}`, duration: durM, ease: 'InOut' });
    el.addEventListener('mouseenter', () => tl.play(), { signal });
    el.addEventListener('mouseleave', () => tl.reverse(), { signal });
  });

  // 15. Pins
  document.querySelectorAll('[data-pin]').forEach((pin) => {
    const pulses = pin.querySelectorAll('[data-pin-pulse]');
    const w = pin.offsetWidth;
    if (pulses.length && w > 0) {
      gsap.fromTo(pulses, { opacity: 1, width: w, height: w }, { opacity: 0, width: 1.6 * w, height: 1.6 * w, duration: durL, ease: 'In', stagger: 0.2, repeat: -1 });
    }
  });

  // 16. Rotating header logo
  const headerLogo = document.querySelector('.header-logo');
  if (headerLogo) {
    const ring = [...headerLogo.querySelectorAll('.header-logo_bg')].find((r) => getComputedStyle(r).display !== 'none');
    if (ring) {
      const state = { speed: 30 };
      let timer = null;
      let dir = 1;
      let angle = 0;
      let interacted = false;
      window.addEventListener('wheel', () => { interacted = true; }, { once: true, signal });
      window.addEventListener('touchmove', () => { interacted = true; }, { once: true, signal });
      const tick = (_t, dt) => {
        const clamped = Math.min(dt, 100);
        angle += state.speed * (clamped / 1000);
        gsap.set(ring, { rotation: angle, transformOrigin: 'center center' });
      };
      gsap.ticker.add(tick);
      tickers.push(tick);

      const onScrollVel = ({ velocity }) => {
        if (!interacted) return;
        if (velocity !== 0) dir = velocity > 0 ? 1 : -1;
        gsap.to(state, { speed: dir * (30 + 10 * Math.abs(velocity)), duration: 0.3, ease: 'Out', overwrite: true });
        clearTimeout(timer);
        timer = setTimeout(() => {
          gsap.to(state, { speed: 30 * dir, duration: durL, ease: 'Out' });
        }, 100);
      };
      if (lenis) {
        lenis.on('scroll', onScrollVel);
        lenisCallbacks.push(onScrollVel);
      }
    }
  }

  // 17. Custom ScrollBar
  const sbMM = gsap.matchMedia();
  mmInstances.push(sbMM);
  sbMM.add(`(min-width: ${breakPoint}px)`, () => {
    const bar = document.querySelector('[data-s-bar]');
    if (!bar) return;
    const thumb = bar.querySelector('[data-s-bar-thumb]');
    const label = bar.querySelector('[data-s-bar-label]');
    let lastPct = -1;
    ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const pct = Math.round(100 * self.progress);
        bar.style.setProperty('--progress', 100 * self.progress + '%');
        if (label && pct !== lastPct) {
          lastPct = pct;
          label.textContent = String(pct).padStart(2, '0');
        }
      },
    });
    let dragging = false;
    thumb.addEventListener('pointerenter', () => { document.body.style.cursor = 'grab'; }, { signal });
    thumb.addEventListener('pointerleave', () => { if (!dragging) document.body.style.cursor = ''; }, { signal });
    thumb.addEventListener('pointerdown', (e) => {
      dragging = true;
      thumb.setPointerCapture(e.pointerId);
      document.body.style.cursor = 'grabbing';
    }, { signal });
    thumb.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (lenis) lenis.scrollTo(ratio * maxScroll, { duration: 3.2 });
    }, { signal });
    thumb.addEventListener('pointerup', () => {
      dragging = false;
      document.body.style.cursor = 'grab';
    }, { signal });
  });

  // 18. Footer Lottie credits
  document.querySelectorAll('.credits').forEach((wrap) => {
    const container = wrap.querySelector('.credits_logo');
    if (!container) return;
    container.innerHTML = '';
    let anim = null;
    // lottie-web is ~300KB: load it on demand, off the critical path
    import('lottie-web').then(({ default: lottie }) => {
      if (signal.aborted) return;
      anim = lottie.loadAnimation({
        container,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: container.getAttribute('data-json'),
      });
      lottieInstances.push(anim);
      anim.goToAndStop(0, true);
    });
    const totalFrames = 99;
    const tl = gsap.timeline({ paused: true });
    const prog = { p: 0 };
    tl.to(prog, {
      p: 1,
      duration: 1,
      ease: 'none',
      onUpdate: () => {
        const f = Math.round(prog.p * (totalFrames - 1));
        if (anim) anim.goToAndStop(f, true);
      },
    });
    wrap.addEventListener('mouseenter', () => gsap.to(tl, { progress: 0.5, duration: 1 }), { signal });
    wrap.addEventListener('mouseleave', () => gsap.to(tl, { progress: 1, duration: 1 }), { signal });
  });

  // 19. Accordion
  let activeAcc = null;
  document.querySelectorAll('[data-accordion-card]').forEach((card) => {
    const content = card.querySelector('[data-accordion-card="content"]');
    const icon = card.querySelector('[data-ico-plus]');
    const pEls = card.querySelectorAll('[data-accordion-card="p"]');
    const ctnEls = card.querySelectorAll('[data-accordion-card="ctn"]');
    if (!content) return;
    gsap.set(content, { height: 0, overflow: 'hidden' });
    const open = () => {
      card.classList.add('is-active');
      gsap.to(content, { height: 'auto', duration: durL, ease: 'Out', onComplete: () => ScrollTrigger.refresh() });
      if (icon) gsap.fromTo(icon, { rotate: 0 }, { rotate: -45, duration: durM, ease: 'InOut', overwrite: true });
      animateTextP(pEls, 'reveal');
      animateCtn(ctnEls, 'reveal');
    };
    const close = () => {
      card.classList.remove('is-active');
      gsap.to(content, { height: 0, duration: durL, ease: 'Out', onComplete: () => ScrollTrigger.refresh(), overwrite: true });
      if (icon) gsap.to(icon, { rotate: -90, duration: durM, ease: 'InOut', overwrite: true });
      animateTextP(pEls, 'hide', 0);
      animateCtn(ctnEls, 'hide', 0);
    };
    card.closeFunc = close;
    card.addEventListener('click', () => {
      if (activeAcc && activeAcc !== card) activeAcc.closeFunc();
      if (activeAcc !== card) {
        open();
        activeAcc = card;
      } else {
        close();
        activeAcc = null;
      }
    }, { signal });
  });

  // 20. Sliders
  gsap.utils.toArray('[data-slider]').forEach((sliderEl) => {
    const slides = sliderEl.querySelectorAll('[data-slider="slide"]');
    if (!slides.length) return;
    const pag = sliderEl.querySelector('[data-slider="pag"]');
    if (slides.length === 1) {
      if (pag) pag.style.display = 'none';
      return;
    }
    const prevBtn = sliderEl.querySelector('[data-slider="prev"]');
    const nextBtn = sliderEl.querySelector('[data-slider="next"]');
    const curEl = sliderEl.querySelector('[data-slider="current"]');
    const totEl = sliderEl.querySelector('[data-slider="total"]');
    const nextNumEl = sliderEl.querySelector('[data-slider="next-num"]');
    const progEl = sliderEl.querySelector('[data-slider="progress"]');

    const state = { current: 0, prev: null, animating: false, autoDuration: 6, length: slides.length };
    let timerId = null;

    const updateNumbers = () => {
      if (curEl) curEl.textContent = state.current + 1;
      if (totEl) totEl.textContent = state.length;
      if (nextNumEl) nextNumEl.textContent = state.current === state.length - 1 ? 1 : state.current + 2;
    };

    const transition = () => {
      const prevSlide = slides[state.prev];
      const nextSlide = slides[state.current];
      const pH = prevSlide.querySelectorAll('[data-slider="h"]');
      const pP = prevSlide.querySelectorAll('[data-slider="p"]');
      const pCtn = prevSlide.querySelectorAll('[data-slider="ctn"]');
      const pImg = prevSlide.querySelectorAll('[data-slider="img"]');
      const nH = nextSlide.querySelectorAll('[data-slider="h"]');
      const nP = nextSlide.querySelectorAll('[data-slider="p"]');
      const nCtn = nextSlide.querySelectorAll('[data-slider="ctn"]');
      const nImg = nextSlide.querySelectorAll('[data-slider="img"]');
      prevSlide.style.zIndex = 0;
      nextSlide.style.zIndex = 1;
      gsap.killTweensOf([prevSlide, nextSlide]);
      gsap
        .timeline({
          onComplete: () => {
            prevSlide.style.zIndex = 'auto';
            nextSlide.style.zIndex = 1;
            state.animating = false;
          },
        })
        .set(nextSlide, { display: 'block', position: 'relative' })
        .set(prevSlide, { display: 'block', position: 'absolute' })
        .add(() => {
          animateTextH(nH, 'initial');
          animateTextP(nP, 'initial');
          animateCtn(nCtn, 'initial');
          animateSlide(nImg, 'initial');
        })
        .add(() => ScrollTrigger.refresh())
        .add(() => {
          animateTextH(pH, 'hide', 0);
          animateTextP(pP, 'hide', 0);
          animateCtn(pCtn, 'hide', 0);
          animateSlide(pImg, 'hide', 0);
          animateSlide(nImg, 'reveal', 0);
        })
        .to({}, { duration: durM })
        .add(() => {
          animateTextH(nH, 'reveal', 0);
          animateTextP(nP, 'reveal', 0);
          animateCtn(nCtn, 'reveal', durS);
        })
        .to({}, { duration: durS })
        .set(prevSlide, { display: 'none' });
    };

    const advance = () => {
      state.animating = true;
      state.prev = state.current;
      state.current = state.current === state.length - 1 ? 0 : state.current + 1;
      updateNumbers();
      transition();
    };

    const startProgress = () => {
      if (progEl) gsap.fromTo(progEl, { width: '0%' }, { width: '100%', duration: state.autoDuration, ease: 'none' });
    };
    const stopTimer = () => {
      clearInterval(timerId);
      if (progEl) {
        gsap.killTweensOf(progEl);
        gsap.set(progEl, { width: '0%' });
      }
    };
    const startTimer = () => {
      startProgress();
      const id = setInterval(() => {
        advance();
        startProgress();
      }, 1000 * state.autoDuration);
      intervals.push(id);
      return id;
    };

    gsap.set(slides, { display: 'none', position: 'absolute' });
    gsap.set(slides[0], { display: 'block', position: 'relative' });
    updateNumbers();

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stopTimer();
          timerId = startTimer();
        } else {
          stopTimer();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(sliderEl);
    observers.push(io);

    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden) stopTimer();
        else {
          stopTimer();
          timerId = startTimer();
        }
      },
      { signal }
    );

    if (prevBtn) {
      prevBtn.addEventListener(
        'click',
        () => {
          if (state.animating) return;
          state.animating = true;
          state.prev = state.current;
          state.current = state.current === 0 ? state.length - 1 : state.current - 1;
          updateNumbers();
          transition();
          stopTimer();
          timerId = startTimer();
        },
        { signal }
      );
    }
    if (nextBtn) {
      nextBtn.addEventListener(
        'click',
        () => {
          if (state.animating) return;
          stopTimer();
          timerId = startTimer();
          advance();
        },
        { signal }
      );
    }
  });

  // 21. Carousel (Swiper if present)
  document.querySelectorAll('[data-carousel]').forEach((el) => {
    const swEl = el.querySelector('.swiper');
    if (!swEl) return;
    const prog = el.querySelector('[data-slider="progress"]');
    const cur = el.querySelector('[data-slider="current"]');
    const tot = el.querySelector('[data-slider="total"]');
    const sw = new Swiper(swEl, {
      modules: [FreeMode, Mousewheel, Navigation],
      direction: 'horizontal',
      freeMode: { enabled: true, momentum: true, momentumRatio: 1, momentumBounce: true, momentumBounceRatio: 1, sticky: false },
      a11y: { enabled: false },
      slidesPerView: 'auto',
      grabCursor: true,
      mousewheel: { forceToAxis: true },
      navigation: { nextEl: el.querySelector('[data-slider="next"]'), prevEl: el.querySelector('[data-slider="prev"]') },
      speed: 800,
      on: {
        progress(_s, p) {
          if (prog) prog.style.width = 100 * p + '%';
        },
        slideChange(s) {
          if (cur) cur.textContent = s.realIndex + 1;
        },
        afterInit(s) {
          if (cur) cur.textContent = 1;
          if (tot) tot.textContent = s.slides.length;
        },
      },
    });
    swiperInstances.push(sw);
  });

  // 22. Lightbox & ImageZoom
  const lbTriggers = Array.from(document.querySelectorAll('[data-lightbox]')).filter((el) => el.offsetParent !== null);
  const lbModal = document.querySelector('[data-lightbox-modal]');
  if (lbTriggers.length && lbModal) {
    const lbImg = lbModal.querySelector('[data-lightbox-img]');
    const lbClose = lbModal.querySelector('[data-slider="close"]');
    const lbPrev = lbModal.querySelector('[data-slider="prev"]');
    const lbNext = lbModal.querySelector('[data-slider="next"]');
    const lbCur = lbModal.querySelector('[data-slider="current"]');
    const lbTot = lbModal.querySelector('[data-slider="total"]');
    const lbProg = lbModal.querySelector('[data-slider="progress"]');
    const srcs = lbTriggers.map((el) => el.src || el.dataset.src);
    let idx = 0;

    const updateLbUI = () => {
      if (lbCur) lbCur.textContent = String(idx + 1).padStart(2, '0');
      if (lbTot) lbTot.textContent = String(srcs.length).padStart(2, '0');
      if (lbProg) gsap.to(lbProg, { width: ((idx + 1) / srcs.length) * 100 + '%', duration: durS, ease: 'Out' });
    };
    const openLb = (i) => {
      idx = i;
      lbImg.src = srcs[idx];
      updateLbUI();
      gsap.set(lbModal, { display: 'block' });
      gsap.fromTo(lbModal, { opacity: 0 }, { opacity: 1, duration: durM, ease: 'Out' });
      gsap.fromTo(lbImg, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: durM, ease: 'Out' });
      lockScroll();
    };
    const closeLb = () => {
      if (getComputedStyle(lbModal).display === 'none') return;
      gsap.to(lbModal, { opacity: 0, duration: durS, ease: 'In', onComplete: () => gsap.set(lbModal, { display: 'none' }) });
      unlockScroll();
    };
    const stepLb = (delta) => {
      if (getComputedStyle(lbModal).display === 'none') return;
      const outX = delta === 1 ? -125 : 125;
      const inX = delta === 1 ? 125 : -125;
      gsap.to(lbImg, {
        xPercent: outX,
        duration: durS,
        ease: 'In',
        onComplete: () => {
          idx = (idx + delta + srcs.length) % srcs.length;
          lbImg.src = srcs[idx];
          updateLbUI();
          gsap.fromTo(lbImg, { xPercent: inX }, { xPercent: 0, duration: durM, ease: 'Out' });
        },
      });
    };

    gsap.set(lbModal, { display: 'none' });
    lbTriggers.forEach((el, i) => el.addEventListener('click', () => openLb(i), { signal }));
    if (lbClose) lbClose.addEventListener('click', closeLb, { signal });
    if (lbPrev) lbPrev.addEventListener('click', () => stepLb(-1), { signal });
    if (lbNext) lbNext.addEventListener('click', () => stepLb(1), { signal });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') stepLb(-1);
      if (e.key === 'ArrowRight') stepLb(1);
    }, { signal });

    // Image Zoom
    const lbContent = document.querySelector('[data-lightbox-content]');
    if (lbContent && lbImg) {
      const pagEl = lbContent.parentElement?.querySelector('.modal_lightbox_pag');
      const closeWrap = lbContent.parentElement?.querySelector('.modal_close');
      const decorEl = document.querySelector('.modal_decor');
      if (window.innerWidth > breakPoint) {
        let zoomed = false;
        let maxPan = 0;
        let targetY = 0;
        let curY = 0;
        const panTick = () => {
          curY += 0.08 * (targetY - curY);
          gsap.set(lbImg, { y: curY });
        };
        const onMove = (e) => {
          if (!zoomed || maxPan <= 0) return;
          targetY = maxPan * (1 - 2 * (e.clientY / window.innerHeight));
        };
        const zoomIn = () => {
          zoomed = true;
          const sc = window.innerWidth / (lbImg.offsetWidth || window.innerWidth);
          const h = lbImg.offsetHeight * sc;
          maxPan = Math.max(0, (h - window.innerHeight) / 2);
          curY = 0;
          targetY = 0;
          gsap.to(lbImg, { scale: sc, duration: durM, ease: 'Out' });
          gsap.ticker.add(panTick);
          tickers.push(panTick);
          document.addEventListener('mousemove', onMove, { signal });
          if (pagEl) gsap.to(pagEl, { yPercent: 100, duration: durM, ease: 'Out' });
          if (closeWrap) gsap.to(closeWrap, { xPercent: 250, duration: durM, ease: 'Out' });
          if (decorEl) gsap.to(decorEl, { scale: 1.1, duration: durM, ease: 'Out' });
          lbImg.style.cursor = 'zoom-out';
        };
        const zoomOut = () => {
          if (!zoomed) return;
          zoomed = false;
          gsap.ticker.remove(panTick);
          targetY = 0;
          gsap.to(lbImg, { scale: 1, y: 0, duration: durM, ease: 'Out' });
          if (pagEl) gsap.to(pagEl, { yPercent: 0, duration: durM, ease: 'Out' });
          if (closeWrap) gsap.to(closeWrap, { xPercent: 0, duration: durM, ease: 'Out' });
          if (decorEl) gsap.to(decorEl, { scale: 1, duration: durM, ease: 'Out' });
          lbImg.style.cursor = 'zoom-in';
        };
        lbImg.style.cursor = 'zoom-in';
        lbImg.addEventListener('click', () => (zoomed ? zoomOut() : zoomIn()), { signal });
        document.addEventListener('keydown', (e) => {
          if (['Escape', 'ArrowLeft', 'ArrowRight'].includes(e.key)) zoomOut();
        }, { signal });
      }
    }
  }

  // 23. Tabs (Amenities & Lot info)
  document.querySelectorAll('[data-tabs]').forEach((tabsEl) => {
    const triggers = [...tabsEl.querySelectorAll('[data-tab-trigger]')];
    const contents = tabsEl.querySelectorAll('[data-tab-content]');
    if (!triggers.length || !contents.length) return;
    let currentIdx = 0;
    let animating = false;
    triggers.forEach((t) => t.classList.remove('is-active'));
    contents.forEach((c) => c.classList.remove('is-active'));
    triggers[0].classList.add('is-active');
    contents[0].classList.add('is-active');

    triggers.forEach((trig, idx) => {
      trig.addEventListener('click', () => {
        if (idx === currentIdx || animating) return;
        const prevTrig = triggers[currentIdx];
        const prevContent = tabsEl.querySelector(`[data-tab-content="${prevTrig.getAttribute('data-tab-trigger')}"]`);
        const nextContent = tabsEl.querySelector(`[data-tab-content="${trig.getAttribute('data-tab-trigger')}"]`);
        if (!prevContent || !nextContent) return;

        const pH = prevContent.querySelectorAll('[data-tab="h"]');
        const pP = prevContent.querySelectorAll('[data-tab="p"]');
        const pCtn = prevContent.querySelectorAll('[data-tab="ctn"]');
        const pS = prevContent.querySelectorAll('[data-tab="slide"]');
        const nH = nextContent.querySelectorAll('[data-tab="h"]');
        const nP = nextContent.querySelectorAll('[data-tab="p"]');
        const nCtn = nextContent.querySelectorAll('[data-tab="ctn"]');
        const nS = nextContent.querySelectorAll('[data-tab="slide"]');

        gsap.killTweensOf([prevContent, nextContent]);
        animating = true;
        gsap
          .timeline({ onComplete: () => { animating = false; } })
          .set(nextContent, { display: 'block', position: 'relative', zIndex: 1 })
          .set(prevContent, { display: 'block', position: 'absolute', zIndex: 0 })
          .add(() => {
            animateTextH(nH, 'initial');
            animateTextP(nP, 'initial');
            animateCtn(nCtn, 'initial');
            animateSlide(nS, 'initial');
          })
          .add(() => ScrollTrigger.refresh())
          .add(() => {
            animateTextH(pH, 'hide', 0);
            animateTextP(pP, 'hide', 0);
            animateCtn(pCtn, 'hide', 0);
            animateSlide(pS, 'hide', 0);
            animateSlide(nS, 'reveal', 0);
          })
          .to({}, { duration: durM })
          .add(() => {
            animateTextH(nH, 'reveal', 0);
            animateTextP(nP, 'reveal', 0);
            animateCtn(nCtn, 'reveal', durS);
          })
          .to({}, { duration: durS })
          .set(prevContent, { display: 'none' });

        prevTrig.classList.remove('is-active');
        trig.classList.add('is-active');
        currentIdx = idx;
      }, { signal });
    });
  });

  // 23b. Amenities: scroll steps through each tab (Central Courtyard → … → High-rise Views) before the page moves on
  (() => {
    const area = document.querySelector('.amen-scroll-area');
    const tabsEl = area && area.querySelector('[data-tabs]');
    if (!tabsEl) return;
    const triggers = [...tabsEl.querySelectorAll('[data-tab-trigger]')];
    if (triggers.length < 2) return;
    let target = 0;
    let timer = null;
    const activeIdx = () => Math.max(0, triggers.findIndex((t) => t.classList.contains('is-active')));
    const settle = () => {
      timer = null;
      const cur = activeIdx();
      if (cur === target) return;
      // one step at a time; clicks are ignored while a transition is running, so keep retrying
      triggers[cur + (target > cur ? 1 : -1)].click();
      timer = setTimeout(settle, 250);
    };
    ScrollTrigger.create({
      trigger: area,
      start: 'top top',
      end: () => `bottom-=${Math.round(amenOverlapPx())} bottom`,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const idx = Math.min(triggers.length - 1, Math.floor(self.progress * (triggers.length + 0.5)));
        if (idx !== target) {
          target = idx;
          if (!timer) settle();
        }
      },
    });
    cleanupFns.push(() => { if (timer) clearTimeout(timer); });
  })();

  // 24. Hero Day/Night tabs
  const heroTabsEl = document.querySelector('[data-tabs-hero]');
  if (heroTabsEl) {
    const triggers = [...heroTabsEl.querySelectorAll('[data-tab-trigger]')];
    const divider = heroTabsEl.querySelector('.hero-s_tabs_divider');
    const syncDivider = () => {
      const act = heroTabsEl.querySelector('[data-tab-trigger].is-active');
      if (act && divider) {
        divider.className = divider.className.replace(/\bis-\S+/g, '').trim();
        divider.classList.add(`is-${act.getAttribute('data-tab-trigger')}`);
      }
    };
    let cur = 0;
    let busy = false;
    triggers.forEach((t) => t.classList.remove('is-active'));
    triggers[0].classList.add('is-active');
    syncDivider();

    triggers.forEach((trig, idx) => {
      trig.addEventListener('click', () => {
        if (idx === cur || busy) return;
        const prevTrig = triggers[cur];
        const prevC = heroTabsEl.querySelector(`[data-tab-content="${prevTrig.getAttribute('data-tab-trigger')}"]`);
        const nextC = heroTabsEl.querySelector(`[data-tab-content="${trig.getAttribute('data-tab-trigger')}"]`);
        const nextImg = nextC?.querySelector('[data-tab="img"]');
        gsap.killTweensOf([prevC, nextC]);
        busy = true;
        gsap
          .timeline({ onComplete: () => { busy = false; } })
          .set(nextC, { display: 'block', position: 'relative', zIndex: 1 })
          .set(prevC, { display: 'block', position: 'absolute', zIndex: 0 })
          .add(() => ScrollTrigger.refresh())
          .fromTo(nextImg, { opacity: 0 }, { opacity: 1, duration: durM, ease: 'InOut', overwrite: true })
          .set(prevC, { display: 'none' });
        prevTrig.classList.remove('is-active');
        trig.classList.add('is-active');
        cur = idx;
        syncDivider();
      }, { signal });
    });
  }

  // 25. Tab highlight bar
  document.querySelectorAll('[data-tabs-hilight]').forEach((wrap) => {
    const tabs = wrap.querySelectorAll('[data-tab]');
    const hl = wrap.querySelector('[data-tab-hilight]');
    if (!tabs.length || !hl) return;
    const isHor = wrap.dataset.tabsHilight === 'hor';
    const moveHighlight = () => {
      setTimeout(() => {
        const act = wrap.querySelector('[data-tab].is-active');
        if (act) {
          gsap.to(hl, {
            ...(isHor ? { x: act.offsetLeft, width: act.offsetWidth } : { y: act.offsetTop, height: act.offsetHeight }),
            duration: durM,
            ease: 'InOut',
          });
        }
      }, 40);
    };
    moveHighlight();
    tabs.forEach((t) => t.addEventListener('click', moveHighlight, { signal }));
  });

  // 26. Book a call Modal
  document.querySelectorAll('[data-modal-cta-btn]').forEach((btn) => {
    const target = btn.getAttribute('data-modal-cta-btn');
    const modal = document.querySelector(`[data-modal-cta="${target}"]`);
    if (!modal) return;
    const ctn = modal.querySelector('[data-modal-container]');
    const over = modal.querySelector('[data-modal-over]');
    const closes = modal.querySelectorAll('[data-modal-close]');
    let isOpen = false;
    gsap.set(modal, { display: 'none' });
    gsap.set(ctn, { transformPerspective: 1000 });

    const open = () => {
      gsap.set([modal, over], { display: 'block' });
      gsap.fromTo(ctn, { scale: 0, rotateX: -90, yPercent: -100, rotate: -25 }, { scale: 1, rotateX: 0, yPercent: 0, rotate: 0, duration: durL, ease: 'Out', overwrite: true });
      gsap.fromTo(over, { opacity: 0 }, { opacity: 1, duration: durL, ease: 'Out', overwrite: true });
      lockScroll();
    };
    const close = () => {
      gsap.to(ctn, { scale: 1, rotateX: 90, yPercent: 200, rotate: 25, duration: durM, ease: 'In', onComplete: () => gsap.set([modal, over], { display: 'none' }), overwrite: true });
      gsap.to(over, { opacity: 0, duration: durM, ease: 'In', overwrite: true });
      unlockScroll();
    };

    btn.addEventListener('click', () => { if (!isOpen) { open(); isOpen = true; } }, { signal });
    closes.forEach((c) => c.addEventListener('click', () => { if (isOpen) { close(); isOpen = false; } }, { signal }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) { close(); isOpen = false; } }, { signal });
  });

  // 27. Mobile Menu Modal
  document.querySelectorAll('[data-modal-menu-btn]').forEach((btn) => {
    const target = btn.getAttribute('data-modal-menu-btn');
    const modal = document.querySelector(`[data-modal-menu="${target}"]`);
    if (!modal) return;
    const ctn = modal.querySelector('[data-modal-container]');
    const over = modal.querySelector('[data-modal-over]');
    const closes = document.querySelectorAll(`[data-modal-close="${target}"]`);
    const partsA = modal.querySelectorAll('[data-part="a"]');
    const partsH = modal.querySelectorAll('[data-part="h"]');
    const partsP = modal.querySelectorAll('[data-part="p"]');
    const partsCtn = modal.querySelectorAll('[data-part="ctn"]');
    const labels = btn.querySelectorAll('.btn-menu_label');
    const ico1 = btn.querySelector('[data-ico-menu="is-1"]');
    const ico2 = btn.querySelector('[data-ico-menu="is-2"]');
    const themed = document.querySelectorAll('[data-theme]');
    let isOpen = false;

    gsap.set(modal, { display: 'none' });
    gsap.set([ico1, ico2], { rotate: 180 });

    const open = () => {
      gsap.set([modal, over], { display: 'block' });
      themed.forEach((el) => {
        if (!el.classList.contains('theme_on-dark')) {
          el.classList.add('theme_on-dark');
          el.setAttribute('data-modal-themed', '');
        }
      });
      labels.forEach((l) => l.classList.toggle('is-active'));
      gsap.fromTo(ctn, { yPercent: 0 }, { yPercent: 0, duration: durL, ease: 'Out', overwrite: true });
      gsap.to(ico1, { rotate: -45, duration: durM, ease: 'InOut', overwrite: true });
      gsap.to(ico2, { rotate: 45, duration: durM, ease: 'InOut', overwrite: true });
      gsap.fromTo(over, { opacity: 0 }, { opacity: 1, duration: durM, ease: 'Out', overwrite: true });
      animateTextA(partsA, 'reveal');
      animateTextH(partsH, 'reveal');
      animateTextP(partsP, 'reveal');
      animateCtn(partsCtn, 'reveal');
      lockScroll();
    };
    const close = () => {
      themed.forEach((el) => {
        if (el.hasAttribute('data-modal-themed')) {
          el.classList.remove('theme_on-dark');
          el.removeAttribute('data-modal-themed');
        }
      });
      labels.forEach((l) => l.classList.toggle('is-active'));
      gsap.to(ctn, { yPercent: 0, duration: durM, ease: 'In', onComplete: () => gsap.set([modal, over], { display: 'none' }), overwrite: true });
      gsap.to(ico1, { rotate: 180, duration: durM, ease: 'InOut', overwrite: true });
      gsap.to(ico2, { rotate: 180, duration: durM, ease: 'InOut', overwrite: true });
      gsap.to(over, { opacity: 0, duration: durM, ease: 'In', overwrite: true });
      animateTextA(partsA, 'hide');
      animateTextH(partsH, 'hide');
      animateTextP(partsP, 'hide');
      animateCtn(partsCtn, 'hide');
      unlockScroll();
    };

    btn.addEventListener('click', () => { if (isOpen) { close(); isOpen = false; } else { open(); isOpen = true; } }, { signal });
    closes.forEach((c) => c.addEventListener('click', () => { if (isOpen) { close(); isOpen = false; } }, { signal }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) { close(); isOpen = false; } }, { signal });
  });

  // 28. Floating tips (desktop cursor follow)
  const tipMM = gsap.matchMedia();
  mmInstances.push(tipMM);
  tipMM.add(`(min-width: ${breakPoint}px)`, () => {
    const tipMap = new Map([...document.querySelectorAll('[floating-tip]')].map((el) => [el.getAttribute('floating-tip'), el]));
    const activeTips = new Set();
    const updateEdges = (tip, x, y) => {
      const rect = tip.getBoundingClientRect();
      tip.classList.toggle('is-left', x + rect.width > window.innerWidth);
      tip.classList.toggle('is-top', y + rect.height > window.innerHeight);
    };
    const showTip = (tip, x, y) => {
      gsap.set(tip, { x, y });
      updateEdges(tip, x, y);
      tip.classList.add('is-active');
      activeTips.add(tip);
    };
    const hideTip = (tip) => {
      tip.classList.remove('is-active', 'is-left', 'is-top');
      activeTips.delete(tip);
    };
    document.addEventListener('mousemove', (e) => {
      activeTips.forEach((tip) => {
        updateEdges(tip, e.clientX, e.clientY);
        gsap.to(tip, { x: e.clientX, y: e.clientY, duration: 2 * durL, ease: 'power3' });
      });
    }, { signal });
    document.querySelectorAll('[floating-tip-trigger]').forEach((trig) => {
      const tip = tipMap.get(trig.getAttribute('floating-tip-trigger'));
      if (!tip) return;
      trig.addEventListener('mouseenter', (e) => showTip(tip, e.clientX, e.clientY), { signal });
      trig.addEventListener('mouseleave', () => hideTip(tip), { signal });
    });
  });

  ScrollTrigger.refresh(true);

  return () => {
    ac.abort();
    intervals.forEach(clearInterval);
    observers.forEach((o) => o.disconnect());
    lottieInstances.forEach((a) => { try { a.destroy(); } catch {} });
    swiperInstances.forEach((s) => { try { s.destroy(true, true); } catch {} });
    mmInstances.forEach((m) => { try { m.revert(); } catch {} });
    tickers.forEach((t) => gsap.ticker.remove(t));
    cleanupFns.forEach((fn) => { try { fn(); } catch {} });
    lenisCallbacks.forEach((cb) => { if (lenis) lenis.off('scroll', cb); });
    ScrollTrigger.getAll().forEach((st) => st.kill());
    localLenisInstances.forEach((inst) => {
      if (inst._ticker) gsap.ticker.remove(inst._ticker);
      try { inst.destroy(); } catch {}
    });
    localLenisInstances = [];
    activeSplits.forEach(({ el, split }) => {
      try { split.revert(); } catch {}
      if (el) el._split = null;
    });
    activeSplits = [];
    unlockScroll();
  };
}
