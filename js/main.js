/* Noor Henna — concept storefront. Original interaction code. */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Data ---------- */
  const PRODUCTS = [
    { id: "cones",  name: "Organic Henna Cones",  detail: "Pack of 6 · Sojat leaf, mixed this week", price: 249, img: "assets/product-cones.jpg", tag: "Best seller" },
    { id: "oil",    name: "Henna Nourish Oil",    detail: "30 ml · Eucalyptus and clove blend",       price: 199, img: "assets/product-oil.jpg",   tag: "New" },
    { id: "kit",    name: "Bridal Mehndi Kit",    detail: "Cones, oil, balm and a practice sheet",    price: 599, img: "assets/product-kit.jpg",   tag: "Gift ready" },
    { id: "powder", name: "Fresh Henna Powder",   detail: "100 g · Stone-ground, triple-sifted",      price: 179, img: "assets/story-leaves.jpg",  tag: "Small batch" },
  ];
  const REVIEWS = [
    { text: "The stain went from terracotta to the deepest <em>mahogany</em> by my wedding morning. Everyone asked where it was done.", by: "Ayesha · Bride, Kannur" },
    { text: "Ordered cones on Monday, drawing by <em>Thursday</em>. The paste smells like the studio itself — fresh and green.", by: "Fathima · Calicut" },
    { text: "They came home for my engagement and did twenty guest hands without rushing a <em>single one</em>.", by: "Anjali · Thalassery" },
    { text: "My daughter's first Eid mehndi. Gentle paste, no itching, and a pattern she refuses to wash <em>off</em>.", by: "Rashida · Kannur" },
  ];

  /* ---------- Loader ---------- */
  const loader = $("#loader");
  const liftLoader = () => loader.classList.add("done");
  if (reduceMotion) liftLoader();
  else window.addEventListener("load", () => setTimeout(liftLoader, 1400));
  setTimeout(liftLoader, 3200); // safety

  /* ---------- Split headings into words ---------- */
  $$(".nh-split, .nh-h1").forEach((h) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3 && n.textContent.trim()) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((piece) => {
            if (!piece.trim()) { frag.append(piece); return; }
            const w = document.createElement("span");
            w.className = "w";
            const inner = document.createElement("span");
            inner.textContent = piece;
            w.append(inner);
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(h);
    h.classList.add("nh-split");
    $$(".w > span", h).forEach((s, i) => (s.style.transitionDelay = `${i * 0.055}s`));
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const d = parseFloat(e.target.dataset.delay || 0);
      setTimeout(() => e.target.classList.add("in"), d * 1000);
      io.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  $$(".nh-reveal, .nh-reveal-img, .nh-split, .nh-product").forEach((el) => io.observe(el));

  /* ---------- Nav behaviour ---------- */
  const nav = $("#nav");
  const progress = $("#progress");
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 30);
    if (y > lastY && y > 320 && !nav.classList.contains("menu-open")) nav.classList.add("hidden");
    else nav.classList.remove("hidden");
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${Math.min(100, (y / max) * 100)}%`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  const navLinks = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    nav.classList.toggle("menu-open", open);
  });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.classList.remove("open");
    nav.classList.remove("menu-open");
  }));

  /* ---------- Hero parallax ---------- */
  const heroImg = $("#heroImg");
  const heroArch = $("#heroArch");
  const mandala = $("#heroMandala");
  let mx = 0, my = 0, cx = 0, cy = 0;
  addEventListener("mousemove", (e) => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  const raf = () => {
    cx += (mx - cx) * 0.06;
    cy += (my - cy) * 0.06;
    if (!reduceMotion) {
      const sc = Math.min(1, scrollY / innerHeight);
      heroImg.style.transform = `scale(${1.08 + sc * 0.06}) translate(${cx * 10}px, ${cy * 10 + sc * 30}px)`;
      heroArch.style.transform = `translateY(${sc * 46}px)`;
      mandala.style.translate = `${cx * -22}px ${cy * -22 + sc * 120}px`;
    }
    requestAnimationFrame(raf);
  };
  if (!reduceMotion) requestAnimationFrame(raf);

  /* ---------- Custom cursor ---------- */
  const dot = $("#cursorDot"), ring = $("#cursorRing");
  let rx = -100, ry = -100, tx = -100, ty = -100;
  addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; dot.style.transform = `translate(${tx - 3.5}px,${ty - 3.5}px)`; }, { passive: true });
  const ringRaf = () => {
    rx += (tx - rx) * 0.16; ry += (ty - ry) * 0.16;
    ring.style.transform = `translate(${rx - 17}px,${ry - 17}px)`;
    requestAnimationFrame(ringRaf);
  };
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduceMotion) {
    requestAnimationFrame(ringRaf);
    $$("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("grow"));
      el.addEventListener("mouseleave", () => ring.classList.remove("grow"));
    });
  } else { dot.remove(); ring.remove(); }

  /* ---------- Marquee: duplicate for seamless loop ---------- */
  const track = $("#marqueeTrack");
  track.innerHTML += track.innerHTML;

  /* ---------- Shop render ---------- */
  const grid = $("#products");
  const inr = (n) => "₹" + n.toLocaleString("en-IN");
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="nh-product" style="transition-delay:${i * 0.08}s">
      <div class="nh-product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="nh-product-tag">${p.tag}</span>
      </div>
      <div class="nh-product-body">
        <h3>${p.name}</h3>
        <p>${p.detail}</p>
        <div class="nh-product-row">
          <span class="nh-price">${inr(p.price)}</span>
          <button class="nh-add" type="button" data-add="${p.id}" data-cursor>Add to bag</button>
        </div>
      </div>
    </article>`).join("");
  $$(".nh-product").forEach((el) => io.observe(el));

  /* ---------- Cart ---------- */
  const cart = new Map();
  const cartEl = $("#cart"), veil = $("#cartVeil"), itemsEl = $("#cartItems"),
        countEl = $("#cartCount"), totalEl = $("#cartTotal");

  const openCart = () => {
    veil.hidden = false;
    requestAnimationFrame(() => veil.classList.add("show"));
    cartEl.classList.add("open");
    cartEl.setAttribute("aria-hidden", "false");
  };
  const closeCart = () => {
    veil.classList.remove("show");
    cartEl.classList.remove("open");
    cartEl.setAttribute("aria-hidden", "true");
    setTimeout(() => (veil.hidden = true), 400);
  };
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  veil.addEventListener("click", closeCart);
  addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

  const renderCart = () => {
    const entries = [...cart.entries()];
    const count = entries.reduce((n, [, q]) => n + q, 0);
    countEl.textContent = count;
    countEl.classList.toggle("on", count > 0);
    if (!entries.length) {
      itemsEl.innerHTML = `<div class="nh-cart-empty"><p>Your bag is empty</p><span>Fresh cones are waiting.</span></div>`;
      totalEl.textContent = inr(0);
      return;
    }
    itemsEl.innerHTML = entries.map(([id, q]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      return `<div class="nh-ci">
        <img src="${p.img}" alt="">
        <div class="nh-ci-info"><h4>${p.name}</h4><span>${inr(p.price)}</span></div>
        <div class="nh-ci-qty">
          <button type="button" data-dec="${id}" aria-label="Less">−</button>
          <b>${q}</b>
          <button type="button" data-inc="${id}" aria-label="More">+</button>
        </div>
      </div>`;
    }).join("");
    totalEl.textContent = inr(entries.reduce((n, [id, q]) => n + PRODUCTS.find((x) => x.id === id).price * q, 0));
  };
  renderCart();

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    cart.set(btn.dataset.add, (cart.get(btn.dataset.add) || 0) + 1);
    renderCart();
    btn.classList.add("added");
    btn.textContent = "In the bag";
    setTimeout(() => { btn.classList.remove("added"); btn.textContent = "Add to bag"; }, 1400);
  });
  itemsEl.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) cart.set(inc.dataset.inc, cart.get(inc.dataset.inc) + 1);
    if (dec) {
      const q = cart.get(dec.dataset.dec) - 1;
      q <= 0 ? cart.delete(dec.dataset.dec) : cart.set(dec.dataset.dec, q);
    }
    if (inc || dec) renderCart();
  });
  $("#checkoutBtn").addEventListener("click", function () {
    this.textContent = "Concept demo — no payment taken";
    setTimeout(() => (this.textContent = "Checkout"), 2200);
  });

  /* ---------- Stats count-up ---------- */
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      statIO.unobserve(e.target);
      const el = e.target, target = +el.dataset.count, suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      reduceMotion ? (el.textContent = target + suffix) : requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => statIO.observe(el));

  /* ---------- Reviews slider ---------- */
  const sliderTrack = $("#sliderTrack"), dotsEl = $("#sliderDots");
  sliderTrack.innerHTML = REVIEWS.map((r) => `
    <div class="nh-slide"><blockquote>“${r.text}”</blockquote><cite>${r.by}</cite></div>`).join("");
  dotsEl.innerHTML = REVIEWS.map((_, i) => `<button type="button" data-dot="${i}" aria-label="Review ${i + 1}"></button>`).join("");
  const dots = $$("[data-dot]", dotsEl);
  let slide = 0, sliderTimer;
  const goSlide = (i) => {
    slide = (i + REVIEWS.length) % REVIEWS.length;
    sliderTrack.style.transform = `translateX(-${slide * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("on", j === slide));
  };
  const autoSlide = () => { clearInterval(sliderTimer); sliderTimer = setInterval(() => goSlide(slide + 1), 5200); };
  dots.forEach((d) => d.addEventListener("click", () => { goSlide(+d.dataset.dot); autoSlide(); }));
  goSlide(0); autoSlide();

  /* ---------- Booking form ---------- */
  $("#bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, note = $("#formNote");
    if (!f.name.value.trim() || !f.phone.value.trim() || !f.date.value) {
      note.textContent = "Please add your name, phone and date.";
      return;
    }
    const when = new Date(f.date.value + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    note.textContent = `Request noted for ${when} in ${f.city.value} — we will call ${f.phone.value} to confirm. (Demo: nothing was sent.)`;
    f.reset();
  });

  /* ---------- Policy dialogs ---------- */
  $$("[data-policy]").forEach((b) =>
    b.addEventListener("click", () => $("#dlg-" + b.dataset.policy).showModal())
  );
})();
