/* =========================================================
   Raed Khdair — v5 "Showreel"
   The whole page is a video: scroll = playhead.
   GSAP + ScrollTrigger + Lenis
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.innerWidth <= 768;

  /* ---------- clock (Palestine time) ---------- */
  const clock = $("[data-clock]");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Hebron" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- marquees: duplicate for seamless loops ---------- */
  $$(".marquee__track").forEach((t) => (t.innerHTML += t.innerHTML));

  /* ---------- about paragraph → words (key words glow green) ---------- */
  const KEY = /^(reliable|Appian|Laravel|React|lifecycle|ship,?)/i;
  const about = $("[data-words]");
  if (about) {
    about.innerHTML = about.textContent.trim().split(/\s+/)
      .map((w) => `<span class="w${KEY.test(w) ? " is-key" : ""}">${w}</span>`).join(" ");
  }

  const loader = $(".loader");
  const finishLoading = () => {
    document.body.classList.remove("is-loading");
    loader && loader.remove();
  };

  /* ---------- no GSAP / reduced motion: static page ---------- */
  if (!window.gsap || !window.ScrollTrigger || reduced) {
    finishLoading();
    $$("[data-counter]").forEach((el) => (el.textContent = el.dataset.counter));
    return;
  }

  document.documentElement.classList.add("js");
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Lenis smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const scrollToY = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.6 }) : window.scrollTo({ top: y, behavior: "smooth" }));

  /* =========================================================
     Optional real video: frame sequence in assets/seq/
     manifest.json → { "count": 120, "pattern": "assets/seq/f_{i}.webp", "pad": 4 }
     ========================================================= */
  const seq = { imgs: [], count: 0, on: false, frame: { i: 0 } };

  async function loadSequence(onProgress) {
    try {
      const res = await fetch("assets/seq/manifest.json", { cache: "no-cache" });
      if (!res.ok) return false;
      const m = await res.json();
      if (!m.count) return false;
      const pad = m.pad || 4;
      seq.count = m.count;
      let done = 0;
      await Promise.all(Array.from({ length: m.count }, (_, i) => new Promise((ok) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = img.onerror = () => { done++; onProgress(done / m.count); ok(); };
        img.src = m.pattern.replace("{i}", String(i + 1).padStart(pad, "0"));
        seq.imgs[i] = img;
      })));
      seq.on = true;
      document.documentElement.classList.add("has-seq");
      return true;
    } catch (e) {
      return false;
    }
  }

  const canvas = $(".film__canvas");
  const ctx = canvas.getContext("2d");
  function drawFrame() {
    if (!seq.on) return;
    const img = seq.imgs[Math.round(seq.frame.i)];
    if (!img || !img.naturalWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w * dpr) { canvas.width = w * dpr; canvas.height = h * dpr; }
    const s = Math.max((w * dpr) / img.naturalWidth, (h * dpr) / img.naturalHeight); // cover
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  }
  window.addEventListener("resize", drawFrame);

  /* =========================================================
     LOADER
     ========================================================= */
  const loadNum = $("[data-load]");
  const loadBar = $(".loader__bar i");
  const shown = { v: 0 };
  let target = 0;
  const setTarget = (p) => (target = Math.max(target, p));

  const imgs = $$(".pose, .hud__avatar img");
  let imgDone = 0;
  const imgPromise = Promise.all(imgs.map((img) => new Promise((ok) => {
    const fin = () => { imgDone++; setTarget(imgDone / imgs.length * 0.5); ok(); };
    if (img.complete) fin(); else { img.addEventListener("load", fin, { once: true }); img.addEventListener("error", fin, { once: true }); }
  })));

  const ticker = () => {
    shown.v += (target * 100 - shown.v) * 0.12;
    loadNum.textContent = Math.round(shown.v);
    loadBar.style.transform = `scaleX(${shown.v / 100})`;
  };
  gsap.ticker.add(ticker);

  Promise.all([
    imgPromise,
    loadSequence((p) => setTarget(0.5 + p * 0.5)),
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((ok) => setTimeout(ok, 900)),
  ]).then(() => {
    setTarget(1);
    gsap.to(shown, {
      v: 100, duration: 0.5, ease: "power2.out", onUpdate: () => {
        loadNum.textContent = Math.round(shown.v);
        loadBar.style.transform = `scaleX(${shown.v / 100})`;
      },
      onComplete: () => { gsap.ticker.remove(ticker); outro(); },
    });
  });

  function outro() {
    gsap.timeline({ onComplete: () => { finishLoading(); } })
      .to(".loader__num, .loader__top, .loader__bottom, .loader__bar", { y: -30, autoAlpha: 0, duration: 0.5, ease: "power2.in", stagger: 0.04 })
      .to(".loader", { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.15");
    intro(0.75);
  }

  /* =========================================================
     INTRO (plays once, then the film becomes scroll-driven)
     ========================================================= */
  function intro(delay) {
    gsap.set(".pose", { xPercent: -50, x: 0 });
    const tl = gsap.timeline({ delay, defaults: { ease: "expo.out" }, onComplete: build });
    tl.from(".film__word", { yPercent: 60, autoAlpha: 0, duration: 1.4, stagger: 0.1 })
      .from(".film__floor", { autoAlpha: 0, duration: 1.6 }, 0)
      .from(".film__spot", { scale: 0.4, autoAlpha: 0, duration: 1.6 }, 0.1);
    if (seq.on) {
      tl.from(canvas, { autoAlpha: 0, scale: 1.05, duration: 1.4 }, 0.2);
      tl.add(drawFrame, 0);
    } else {
      tl.from(".pose--0", { y: 120, autoAlpha: 0, duration: 1.4 }, 0.25);
    }
    tl.from(".scene--1 > *", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.6)
      .from(".film__hint", { autoAlpha: 0, duration: 1 }, 0.9)
      .from(".hud > *", { y: -20, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.4)
      .from(".scrubber", { y: 40, autoAlpha: 0, duration: 1 }, 0.6);
  }

  /* =========================================================
     BUILD all scroll scenes (after intro, so start values are final)
     ========================================================= */
  function build() {
    lenis && lenis.start();
    buildFilm();
    buildAbout();
    buildWork();
    buildSkills();
    buildJourney();
    buildContact();
    buildScrubber();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }

  /* ---------- FILM: pinned, scroll-scrubbed scenes ---------- */
  function buildFilm() {
    const film = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: ".film",
        start: "top top",
        end: () => "+=" + window.innerHeight * (isMobile() ? 3.2 : 4.5),
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });

    // whole-film background motion (moving forward on the neon floor)
    film.fromTo(".film__floor", { backgroundPosition: "0px 0px" }, { backgroundPosition: "0px 700px", duration: 10 }, 0)
      .to(".film__hint", { autoAlpha: 0, duration: 0.4 }, 0)
      .to(".film__word:first-child", { xPercent: -18, duration: 4 }, 0)
      .to(".film__word--outline", { xPercent: 14, duration: 4 }, 0)
      .to(".film__name", { autoAlpha: 0.25, scale: 1.08, duration: 3 }, 0.5);

    if (seq.on) {
      film.to(seq.frame, { i: seq.count - 1, duration: 10, snap: "i", onUpdate: drawFrame }, 0);
    } else {
      // "camera" push-in on the seated shot
      film.fromTo(".pose--0", { scale: 1, y: 0 }, { scale: 1.12, y: 30, duration: 3 }, 0)
        // CUT 1 → standing, arms crossed
        .to(".film__flash", { opacity: 0.7, duration: 0.25 }, 2.9)
        .to(".film__flash", { opacity: 0, duration: 0.5 }, 3.15)
        .to(".pose--0", { autoAlpha: 0, filter: "blur(14px)", scale: 1.25, duration: 0.4 }, 2.95)
        .fromTo(".pose--1", { autoAlpha: 0, xPercent: -75, scale: 0.92, filter: "blur(14px)" }, { autoAlpha: 1, xPercent: -50, scale: 1, filter: "blur(0px)", duration: 0.6 }, 3.05)
        .to(".pose--1", { scale: 1.06, xPercent: -44, duration: 2.6 }, 3.65)
        // CUT 2 → presenting
        .to(".film__flash", { opacity: 0.7, duration: 0.25 }, 6.1)
        .to(".film__flash", { opacity: 0, duration: 0.5 }, 6.35)
        .to(".pose--1", { autoAlpha: 0, filter: "blur(14px)", xPercent: -20, duration: 0.4 }, 6.15)
        .fromTo(".pose--2", { autoAlpha: 0, xPercent: -90, filter: "blur(14px)" }, { autoAlpha: 1, xPercent: -50, filter: "blur(0px)", duration: 0.6 }, 6.25)
        .to(".pose--2", { scale: 1.05, duration: 2.2 }, 6.85);
    }

    // text scenes
    film.to(".scene--1", { autoAlpha: 0, y: -40, duration: 0.8 }, 0.8)
      .fromTo(".scene--2", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 1.3)
      .to(".scene--2", { autoAlpha: 0, y: -60, duration: 0.6 }, 2.7)
      .fromTo(".scene--3", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 3.3)
      .fromTo(".scene__stack li", { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.25 }, 3.3)
      .to(".scene--3", { autoAlpha: 0, x: 60, duration: 0.6 }, 5.7)
      .fromTo(".scene--4", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 6.5)
      .fromTo(".scene__nums > div", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.25 }, 6.5)
      // fade to the next chapter
      .to(".scene--4", { autoAlpha: 0, y: -40, duration: 0.6 }, 9)
      .to(".film__poses, .film__canvas", { autoAlpha: 0, y: -80, duration: 1 }, 9)
      .to(".film__name", { autoAlpha: 0, duration: 0.8 }, 9.1)
      .to(".film__spot", { scale: 1.6, autoAlpha: 0, duration: 1 }, 9);
  }

  /* ---------- ABOUT: pinned, words light up, counters run with scroll ---------- */
  function buildAbout() {
    const words = $$(".about__text .w");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: ".about", start: "top top",
        end: () => "+=" + window.innerHeight * (isMobile() ? 1.4 : 1.8),
        pin: ".about__pin", scrub: 0.6, invalidateOnRefresh: true,
      },
    });
    tl.from(".about .eyebrow", { autoAlpha: 0, x: -20, duration: 0.5 }, 0)
      .to(words, { opacity: 1, duration: 0.4, stagger: 0.12 }, 0.2)
      .from(".about__figure", { xPercent: 40, autoAlpha: 0, duration: 2.5 }, 0)
      .from(".stat", { autoAlpha: 0, y: 30, duration: 0.8, stagger: 0.2 }, words.length * 0.12 - 0.6);
    $$("[data-counter]").forEach((el, i) => {
      const o = { v: 0 };
      tl.to(o, { v: +el.dataset.counter, duration: 1.2, onUpdate: () => (el.textContent = Math.round(o.v)) }, words.length * 0.12 - 0.4 + i * 0.2);
    });
  }

  /* ---------- WORK: horizontal film strip ---------- */
  function buildWork() {
    const track = $(".strip__track");
    const frames = $$(".frame", track);
    const counter = $("[data-work-i]");
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: "none",
      onUpdate: () => {
        const mid = window.innerWidth / 2;
        let best = 0, bestD = Infinity;
        frames.forEach((f, i) => {
          const r = f.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid);
          if (d < bestD) { bestD = d; best = i; }
        });
        counter.textContent = String(Math.max(1, best)).padStart(2, "0");
      },
      scrollTrigger: {
        trigger: ".work", start: "top top", end: () => "+=" + dist(),
        pin: ".work__pin", scrub: 0.8, invalidateOnRefresh: true,
      },
    });
    // mockups slide up as each frame enters the screen
    frames.slice(1).forEach((f) => {
      gsap.from($(".mock", f), {
        yPercent: 40, rotation: 3, ease: "none",
        scrollTrigger: { trigger: f, containerAnimation: tween, start: "left right", end: "center center", scrub: true },
      });
    });
    gsap.from(".work .eyebrow, .work__count", { autoAlpha: 0, y: 20, stagger: 0.1, scrollTrigger: { trigger: ".work", start: "top 70%", once: true } });
  }

  /* ---------- SKILLS: marquees react to scroll velocity ---------- */
  function buildSkills() {
    $$(".marquee").forEach((m) => {
      const dir = +m.dataset.dir || 1;
      const t = $(".marquee__track", m);
      const loop = gsap.fromTo(t, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, ease: "none", duration: 30, repeat: -1 });
      const speed = gsap.quickTo(loop, "timeScale", { duration: 0.5, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: m, start: "top bottom", end: "bottom top",
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-5, 5, self.getVelocity() / 250);
          speed((1 + Math.abs(v)) * (self.direction || 1));
        },
        onLeave: () => speed(1), onLeaveBack: () => speed(1),
      });
    });
    gsap.from(".skill", {
      autoAlpha: 0, y: 40, duration: 0.9, ease: "expo.out", stagger: 0.08,
      scrollTrigger: { trigger: ".skills__grid", start: "top 85%", once: true },
    });
  }

  /* ---------- JOURNEY ---------- */
  function buildJourney() {
    gsap.from(".journey__head > *", { autoAlpha: 0, y: 40, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".journey", start: "top 75%", once: true } });
    gsap.to(".timeline__line i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 60%", end: "bottom 60%", scrub: 0.4 } });
    $$(".tl").forEach((tl) => {
      gsap.from(tl, { autoAlpha: 0, x: 40, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: tl, start: "top 88%", once: true } });
      ScrollTrigger.create({
        trigger: tl, start: "top 60%",
        onEnter: () => tl.classList.add("is-active"),
        onLeaveBack: () => tl.classList.remove("is-active"),
      });
    });
  }

  /* ---------- CONTACT: final scene ---------- */
  function buildContact() {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".contact", start: "top 65%", once: true }, defaults: { ease: "expo.out" } });
    tl.from(".contact .eyebrow", { autoAlpha: 0, x: -20, duration: 0.8 })
      .from(".contact__title", { yPercent: 30, autoAlpha: 0, duration: 1.2 }, 0.1)
      .from(".contact__text > p, .contact__actions, .contact__links", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.3)
      .from(".contact__visual img", { y: 120, autoAlpha: 0, duration: 1.2 }, 0.2)
      .to(".contact__visual img", { rotation: 3, transformOrigin: "50% 100%", duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 5 }, 1.1);
  }

  /* ---------- SCRUBBER: page progress as a video timeline ---------- */
  function buildScrubber() {
    const fill = $(".scrubber__fill");
    const head = $(".scrubber__head");
    const tc = $("[data-tc]");
    const chapterEl = $("[data-chapter]");
    const marks = $(".scrubber__marks");
    const track = $(".scrubber__track");
    const sections = $$("[data-chapter-name]");
    const REEL_SECONDS = 150, FPS = 24;
    const pad = (n) => String(n).padStart(2, "0");
    const navLinks = $$(".hud__nav a");

    const chapterST = sections.map((sec, i) => ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onToggle: (self) => {
        if (!self.isActive) return;
        chapterEl.textContent = `${pad(i + 1)} · ${sec.dataset.chapterName}`;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + sec.id));
      },
    }));

    const layoutMarks = () => {
      const max = ScrollTrigger.maxScroll(window) || 1;
      marks.innerHTML = chapterST.slice(1).map((st) => `<i style="left:${Math.min(100, (st.start + window.innerHeight * 0.5) / max * 100)}%"></i>`).join("");
    };
    ScrollTrigger.addEventListener("refresh", layoutMarks);

    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        const p = self.progress;
        fill.style.transform = `scaleX(${p})`;
        head.style.left = p * 100 + "%";
        const t = p * REEL_SECONDS;
        const f = Math.floor((t % 1) * FPS);
        tc.textContent = `00:${pad(Math.floor(t / 60))}:${pad(Math.floor(t % 60))}:${pad(f)}`;
      },
    });

    // click the timeline to seek, like a video player
    track.style.cursor = "pointer";
    track.parentElement.removeAttribute("aria-hidden");
    track.addEventListener("click", (e) => {
      const r = track.getBoundingClientRect();
      scrollToY(((e.clientX - r.left) / r.width) * ScrollTrigger.maxScroll(window));
    });
  }

  /* ---------- anchor links ---------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      e.preventDefault();
      if (id === "#top") return scrollToY(0);
      const el = $(id);
      if (!el) return;
      // pinned sections are wrapped in a pin-spacer; scroll to the spacer's top
      const box = el.parentElement.classList.contains("pin-spacer") ? el.parentElement : el;
      scrollToY(box.getBoundingClientRect().top + window.scrollY);
    });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
