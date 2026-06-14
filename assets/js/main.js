/* ================================================================
   DMV Cleaning Service — Main JS
   Pure vanilla. Zero dependencies. Designed to feel like Framer.
   ================================================================ */

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

/* ---------- Loader ---------- */
(function loader() {
  const el = document.querySelector(".loader");
  if (!el) {
    document.dispatchEvent(new CustomEvent("page:ready"));
    return;
  }
  requestAnimationFrame(() => el.classList.add("loading"));
  const reveal = () => {
    el.classList.add("done");
    document.dispatchEvent(new CustomEvent("page:ready"));
  };
  if (document.readyState === "complete") setTimeout(reveal, 700);
  else window.addEventListener("load", () => setTimeout(reveal, 700));
})();

/* ---------- Sticky header ---------- */
(function stickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* ---------- Mobile menu ---------- */
(function mobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.classList.remove("open");
    document.body.style.overflow = "";
  }));
})();

/* ---------- Split words for animated headlines ---------- */
(function splitWords() {
  document.querySelectorAll("[data-split]").forEach(el => {
    const text = el.textContent.trim();
    el.setAttribute("aria-label", text);
    el.classList.add("split-words");
    el.innerHTML = text
      .split(/(\s+)/)
      .map(part => {
        if (/^\s+$/.test(part)) return part;
        return `<span class="word"><span>${part}</span></span>`;
      })
      .join("");
  });
})();

/* ---------- IntersectionObserver reveals ---------- */
(function reveals() {
  const els = document.querySelectorAll(".reveal, .reveal-stagger, .image-reveal, .split-words");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("in-view"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  els.forEach(el => io.observe(el));
})();

/* ---------- Parallax hero (transform on scroll) ---------- */
(function heroParallax() {
  const bg = document.querySelector(".hero-bg");
  if (!bg) return;
  const hero = bg.parentElement;
  let ticking = false;
  const update = () => {
    const rect = hero.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 when hero top is at viewport top, 1 when fully scrolled past
    const progress = Math.max(0, Math.min(1, -rect.top / (rect.height || vh)));
    const scale = 1.08 + progress * 0.10;
    const ty = progress * 12;
    bg.style.transform = `scale(${scale}) translateY(${ty}%)`;
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
})();

/* ---------- Magnetic buttons ---------- */
(function magnetic() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".magnetic").forEach(el => {
    el.style.transition = `transform .55s ${EASE}`;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = `transform .7s ${SPRING}`;
      el.style.transform = "translate(0,0)";
      // restore quicker easing for next move
      setTimeout(() => { el.style.transition = `transform .55s ${EASE}`; }, 700);
    });
  });
})();

/* ---------- Custom cursor blob ---------- */
(function cursor() {
  if (window.matchMedia("(hover: none)").matches) return;
  const blob = document.createElement("div");
  blob.className = "cursor-blob";
  document.body.appendChild(blob);

  let tx = 0, ty = 0, x = 0, y = 0;
  document.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    blob.classList.add("visible");
  });
  document.addEventListener("mouseleave", () => blob.classList.remove("visible"));

  const tick = () => {
    x += (tx - x) * 0.18;
    y += (ty - y) * 0.18;
    blob.style.left = x + "px";
    blob.style.top = y + "px";
    requestAnimationFrame(tick);
  };
  tick();

  document.querySelectorAll("a, button, .service-card, .info-card").forEach(el => {
    el.addEventListener("mouseenter", () => blob.classList.add("hover"));
    el.addEventListener("mouseleave", () => blob.classList.remove("hover"));
  });
})();

/* ---------- Animated counters ---------- */
(function counters() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  const fmt = (n) => Math.round(n).toLocaleString();

  const start = (el) => {
    const target = parseFloat(el.dataset.count);
    const duration = parseFloat(el.dataset.duration || "1.8");
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min((now - t0) / 1000 / duration, 1);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      el.textContent = fmt(target * eased);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    els.forEach(start);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { start(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
})();

/* ---------- Marquee duplicate (seamless scroll) ---------- */
(function marquee() {
  document.querySelectorAll(".marquee-track").forEach(track => {
    track.innerHTML = track.innerHTML + track.innerHTML;
  });
})();

/* ---------- Hero entrance — uses CSS classes ---------- */
(function heroEntrance() {
  const hero = document.querySelector(".hero, .page-hero");
  if (!hero) return;
  document.addEventListener("page:ready", () => {
    hero.classList.add("loaded");
  });
})();

/* ---------- Form handling (with toast) ---------- */
(function form() {
  const form = document.querySelector(".contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const required = form.querySelectorAll("[required]");
    let ok = true;
    required.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = "#c0392b";
        ok = false;
      } else {
        input.style.borderColor = "";
      }
    });
    if (!ok) return;

    const btn = form.querySelector("[type=submit]");
    const orig = btn.innerHTML;
    btn.innerHTML = `<span>Sending…</span>`;
    btn.disabled = true;

    setTimeout(() => {
      const toast = document.createElement("div");
      toast.className = "toast";
      toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg> Message sent — we'll be in touch within 24 hours.`;
      document.body.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add("visible"));
      setTimeout(() => {
        toast.classList.remove("visible");
        setTimeout(() => toast.remove(), 600);
      }, 4000);
      form.reset();
      btn.innerHTML = orig;
      btn.disabled = false;
    }, 900);
  });
})();

/* ---------- Smooth scroll for in-page links ---------- */
(function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();
