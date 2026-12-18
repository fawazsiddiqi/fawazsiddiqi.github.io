/* fawazsiddiqi.dev — theme, mobile nav, pointer lighting, glass refraction.
   No dependencies. Everything degrades to a working page if any piece bails. */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  // Only Chromium supports SVG filters inside backdrop-filter, which is what real
  // refraction needs. userAgentData exists only there, which makes it a safe probe.
  // Phones skip it: re-filtering the backdrop every scroll frame is the most
  // expensive thing on the page, and they get the same frosted glass Safari does.
  const canRefract = !!(navigator.userAgentData?.brands || []).some((b) => /Chromium/i.test(b.brand)) && innerWidth >= 860;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  // iOS Safari only applies :active (the press states in site.css) once the page
  // listens for touches.
  document.addEventListener("touchstart", () => {}, { passive: true });

  /* ---------- theme ---------------------------------------------------- */

  const themeBtn = $("[data-theme-toggle]");
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  let wanted = root.dataset.theme || "dark";   // what the last tap asked for, applied or not
  let wipe = null;                              // the theme transition while it runs
  const iosSafari = CSS.supports("-webkit-touch-callout", "none");   // the same test as site.css

  // Only a tap saves a choice (`save`), and a choice that matches the system clears
  // it instead, so the site goes back to following the system. The key was renamed
  // from "theme", which the old code wrote on every page load.
  function setTheme(next, save) {
    wanted = next;
    root.dataset.theme = next;
    if (save) {
      try {
        if (next === (systemDark.matches ? "dark" : "light")) localStorage.removeItem("theme-choice");
        else localStorage.setItem("theme-choice", next);
      } catch (e) { /* private mode */ }
    }
    syncBars();
    if (themeBtn) themeBtn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    document.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  }

  // Browser bars that read theme-color (iOS 18, Android) get the page's own background,
  // which on iOS is the colour its top edge fades into.
  function syncBars() {
    const bg = getComputedStyle(document.body).backgroundColor;
    $$('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", bg));
  }

  // iOS: while a view transition's overlay is up, Safari fills its status bar and toolbar
  // with solid colour. So there the theme colours fade in place (.theme-fade in site.css)
  // and the page shows through the bars the whole time. A tap mid-fade turns it around.
  // The content and nav fade out, the theme switches while they're hidden, and they fade
  // back in already in the new colours: fading text and panels through each other's
  // colours passed through a grey where the text all but vanished.
  async function fadeTheme(next) {
    wanted = next;   // a quick second tap counts from here
    const layers = [$("#main"), $(".nav-wrap"), $(".site-footer")].filter(Boolean);
    const fade = (from, to, ms) => (reduceMotion.matches ? [] : layers.map((el) =>
      el.animate({ opacity: [from, to] }, { duration: ms, easing: "ease-out", fill: to ? "none" : "forwards" })));
    const out = fade(1, 0, 120);
    await new Promise((r) => setTimeout(r, out.length ? 120 : 0));   // a timer, not the animation: frames can stall
    root.classList.add("theme-switch", "theme-fade");
    setTheme(wanted, true);
    // the background leads: the content comes back once it has mostly arrived, rather
    // than dark text fading in over a still-dark background (or light over light)
    setTimeout(() => { out.forEach((a) => a.cancel()); fade(0, 1, 200); }, out.length ? 120 : 0);
    // Done when the background has arrived; a tap that reversed it cancels these and
    // waits on its own.
    Promise.all(root.getAnimations().map((a) => a.finished)).then(() => {
      if (root.getAnimations().length) return;
      root.classList.remove("theme-switch", "theme-fade");
      syncBars();
    }, () => {});
  }


  function toggleTheme() {
    const next = wanted === "dark" ? "light" : "dark";
    // A tap during the wipe is a change of mind: end the wipe and take it at once.
    if (wipe) { wipe.skipTransition(); return setTheme(next, true); }
    if (iosSafari || !document.startViewTransition) return fadeTheme(next);
    wanted = next;

    // circular wipe out of the toggle (reduced motion keeps the plain cross-fade);
    // .theme-switch tells site.css that this transition is the whole change
    const wiping = !reduceMotion.matches;
    root.classList.add("theme-switch");
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    // Safari can take ~1s to invoke the transition callback; apply the theme
    // anyway after a beat so the toggle never feels stuck. It applies `wanted`,
    // not `next`, so a late callback can't undo a tap that came after it.
    let applied = false;
    const apply = () => { if (!applied) { applied = true; setTheme(wanted, true); } };
    setTimeout(apply, 220);
    const vt = wipe = document.startViewTransition(apply);
    vt.finished.finally(() => { root.classList.remove("theme-switch"); if (wipe === vt) wipe = null; });
    vt.ready.then(() => {
      if (!wiping) return;
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(.3,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => { /* skipped, e.g. a page navigation started mid-wipe: the theme still applies */ });
  }

  if (themeBtn) {
    setTheme(wanted);
    themeBtn.addEventListener("click", toggleTheme);
    // While the wipe runs, Chromium and Firefox hand every tap to <html>, so the
    // toggle never hears a second one. Catch taps here instead: on the toggle (plus
    // its 5px of hit padding) they flip it back; anywhere else they end the wipe.
    addEventListener("pointerdown", (e) => {
      if (!wipe || themeBtn.contains(e.target)) return;   // WebKit still delivers them to the toggle
      const r = themeBtn.getBoundingClientRect();
      const onToggle = Math.abs(e.clientX - (r.left + r.width / 2)) <= r.width / 2 + 5 &&
        Math.abs(e.clientY - (r.top + r.height / 2)) <= r.height / 2 + 5;
      if (onToggle) toggleTheme(); else wipe.skipTransition();
    }, true);
  }

  systemDark.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme-choice"); } catch (err) { /* ignore */ }
    if (!saved) setTheme(e.matches ? "dark" : "light");
  });

  /* ---------- mobile menu ----------------------------------------------- */
  // Each nav item is its own page now; the active one is marked server-side
  // (aria-current="page") and its pill morphs between pages via view transitions.

  const nav = $(".nav");
  const navToggle = $(".nav-toggle");
  const menuInner = $(".nav-menu-inner");
  // The menu opens to its links' real height (site.css caps it to the screen), so the
  // easing plays out in full both ways.
  const fitMenu = () => nav.style.setProperty("--menu-h", menuInner.offsetHeight + "px");

  function closeMenu() {
    if (!nav || !nav.hasAttribute("data-open")) return;
    nav.removeAttribute("data-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }

  if (navToggle && nav && menuInner) {
    navToggle.addEventListener("click", () => {
      fitMenu();
      const open = nav.toggleAttribute("data-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !nav.hasAttribute("data-open")) return;
      closeMenu();
      navToggle.focus();
    });
    // a tap anywhere outside the menu closes it
    document.addEventListener("pointerdown", (e) => { if (!nav.contains(e.target)) closeMenu(); });
  }

  /* ---------- iOS: change pages in place -------------------------------- */
  // A real page load in iOS Safari cuts hard and flickers its status bar, and a view
  // transition there paints its bars solid. So on iOS, links within the site swap the
  // page's content in place: fetch the page, fade the old content out and the new in,
  // and keep the nav and the light field running. Anything unexpected loads normally.

  const main = $("#main");
  const footer = $(".site-footer");
  async function go(url, push) {
    closeMenu();
    // the fade-out holds at 0 until the swap; the fade-in leaves nothing behind, so the
    // content can never be left hidden
    const fade = (from, to, ms) => (reduceMotion.matches ? null : main.animate({ opacity: [from, to] }, { duration: ms, easing: "ease-out", fill: to ? "none" : "forwards" }));
    const out = fade(1, 0, 140);
    let doc;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status);
      doc = new DOMParser().parseFromString(await res.text(), "text/html");
    } catch (e) { return location.assign(url); }
    const next = doc.getElementById("main");
    if (!next) return location.assign(url);   // e.g. a redirect stub
    await out?.finished;
    main.innerHTML = next.innerHTML;
    footer.innerHTML = doc.querySelector(".site-footer")?.innerHTML ?? footer.innerHTML;
    document.title = doc.title;
    const links = doc.querySelectorAll(".nav-link");
    $$(".nav-link").forEach((a, i) => (links[i]?.hasAttribute("aria-current") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    $(".nav-current").textContent = doc.querySelector(".nav-current")?.textContent ?? "";
    if (push) history.pushState(null, "", url);
    scrollTo(0, 0);
    out?.cancel();
    fade(0, 1, 220);
  }

  if (iosSafari && main && footer) {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || a.target || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.hash && url.pathname === location.pathname)) return;
      e.preventDefault();
      if (url.href !== location.href) go(url.href, true);
    });
    addEventListener("popstate", () => go(location.href, false));
  }

  /* ---------- pointer lighting ----------------------------------------- */

  const lit = new Set();
  if ("IntersectionObserver" in window) {
    const litObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? lit.add(e.target) : lit.delete(e.target))),
      { rootMargin: "20% 0px" }
    );
    $$(".panel, .lg").forEach((el) => litObs.observe(el));
  }

  let px = innerWidth * 0.5;
  let py = -200;
  let lightRaf = 0;

  function paintLight() {
    lightRaf = 0;
    for (const el of lit) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", (px - r.left).toFixed(1) + "px");
      el.style.setProperty("--ly", (py - r.top).toFixed(1) + "px");
    }
  }
  const queueLight = () => { if (!lightRaf) lightRaf = requestAnimationFrame(paintLight); };

  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    px = e.clientX; py = e.clientY;
    queueLight();
  }, { passive: true });

  /* ---------- scroll: edge fade under the nav --------------------------- */

  let scrollRaf = 0;
  function onScrollFrame() {
    scrollRaf = 0;
    root.classList.toggle("is-scrolled", scrollY > 24);
    queueLight();
  }
  addEventListener("scroll", () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(onScrollFrame); }, { passive: true });

  /* ---------- refraction: displacement maps for Chromium ---------------- */

  const filterHost = $("#glass-filters");
  let filterSeq = 0;

  // signed distance to a rounded rectangle, negative inside
  function sdRoundRect(x, y, w, h, r) {
    const qx = Math.abs(x - w / 2) - (w / 2 - r);
    const qy = Math.abs(y - h / 2) - (h / 2 - r);
    const ax = Math.max(qx, 0);
    const ay = Math.max(qy, 0);
    return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - r;
  }

  // Encodes, per pixel, how far the backdrop should be pushed: strongest at the
  // bezel, like the thick rounded edge of a pane of glass, and zero in the middle.
  function displacementMap(w, h, radius, bezel) {
    // Generated at half resolution: the map is smooth, feImage scales it back up,
    // and it keeps this per-pixel loop (plus the PNG encode) off the critical path.
    const q = 0.5;
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * q));
    c.height = Math.max(1, Math.round(h * q));
    radius *= q; bezel *= q;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(c.width, c.height);
    const d = img.data;

    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        const i = (y * c.width + x) * 4;
        const px0 = x + 0.5;
        const py0 = y + 0.5;
        const dist = sdRoundRect(px0, py0, c.width, c.height, radius);
        let nx = 0;
        let ny = 0;
        let m = 0;
        if (dist < 0) {
          m = Math.pow(1 - clamp(-dist / bezel, 0, 1), 1.7);   // refraction concentrates at the rim
          // outward normal, by central difference
          nx = sdRoundRect(px0 + 1, py0, c.width, c.height, radius) - sdRoundRect(px0 - 1, py0, c.width, c.height, radius);
          ny = sdRoundRect(px0, py0 + 1, c.width, c.height, radius) - sdRoundRect(px0, py0 - 1, c.width, c.height, radius);
          const len = Math.hypot(nx, ny) || 1;
          nx /= len; ny /= len;
        }
        // sample from further inside: push against the outward normal
        d[i] = clamp(128 - nx * m * 127, 0, 255);
        d[i + 1] = clamp(128 - ny * m * 127, 0, 255);
        d[i + 2] = 128;
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  /* Builds (or rebuilds) one filter sized to the element and points the
     element's backdrop-filter at it. opts: radius, bezel, scale, extra (css
     filters applied before the displacement). */
  function refract(el, opts) {
    if (!canRefract || !filterHost) return;
    const rect = el.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (!w || !h) return;
    if (el._rf && el._rf.w === w && el._rf.h === h) return;

    const id = el._rf?.id || `rf-${++filterSeq}`;
    const radius = Math.min(opts.radius ?? h / 2, Math.min(w, h) / 2);
    const bezel = opts.bezel ?? Math.min(22, Math.min(w, h) * 0.32);
    const href = displacementMap(w, h, radius, bezel);

    el._rf?.node?.remove();
    const filter = svg("filter", {
      id, filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB",
      x: 0, y: 0, width: w, height: h,
    });
    filter.appendChild(svg("feImage", { href, x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none", result: "map" }));
    filter.appendChild(svg("feDisplacementMap", {
      in: "SourceGraphic", in2: "map", scale: opts.scale ?? bezel * 1.7, xChannelSelector: "R", yChannelSelector: "G",
    }));

    filterHost.appendChild(filter);
    el._rf = { id, w, h, node: filter };
    el.style.backdropFilter = el.style.webkitBackdropFilter = `${opts.extra || ""} url(#${id})`.trim();
  }

  const refractTargets = [];
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60));
  function registerRefraction(el, opts) {
    if (!el || !canRefract) return;
    refractTargets.push([el, opts]);
    idle(() => refract(el, opts), { timeout: 600 });
  }
  const refreshRefraction = () => refractTargets.forEach(([el, opts]) => refract(el, opts));

  if (nav) registerRefraction(nav, { radius: 999, bezel: 16, scale: 26, extra: "blur(7px) saturate(180%)" });

  /* ---------- diagram zoom ---------------------------------------------- */

  // A diagram link opens its picture full screen instead of a new page: wheel, pinch,
  // double-click/tap or +/- zoom, dragging or the arrow keys pan, Esc or a tap beside it
  // closes. New-tab clicks and pages without JS still follow the link to the file.
  // Captured on document so it runs before the iOS in-place navigation handler.
  let zoom;
  function buildZoom() {
    const el = document.createElement("dialog");
    el.className = "zoom";
    el.setAttribute("aria-label", "Zoomed image");
    el.tabIndex = -1;   // focused on open instead of the close button, so a tap shows no ring
    el.innerHTML = '<img alt=""><button class="zoom-close" type="button" aria-label="Close">×</button>' +
      '<p class="zoom-hint">Scroll, pinch or double-tap to zoom</p>';
    document.body.append(el);
    const img = $("img", el);
    const MAX = 6;
    let s = 1, x = 0, y = 0;

    const apply = (animate) => {
      img.style.transition = animate && !reduceMotion.matches ? "transform 0.25s var(--ease)" : "none";
      img.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    };
    // fit the picture to the screen (SVGs scale up crisply; the PNGs are 2x)
    const reset = (animate) => {
      const W = el.clientWidth, H = el.clientHeight;
      const nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
      const f = Math.min((W - 32) / nw, (H - 112) / nh);
      img.style.width = nw * f + "px";
      s = 1; x = (W - nw * f) / 2; y = (H - nh * f) / 2;
      apply(animate);
    };
    const zoomAt = (cx, cy, k, animate) => {
      const next = clamp(s * k, 1, MAX);
      if (next === 1) return reset(animate);
      k = next / s;
      x = cx - (cx - x) * k; y = cy - (cy - y) * k; s = next;
      apply(animate);
    };

    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.002)));
    }, { passive: false });

    // pointers: one drags (when zoomed), two pinch; a still tap on the picture twice
    // toggles zoom, a tap beside it closes
    const pts = new Map();
    let start = null, moved = false, onImg = false, lastTap = 0;
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".zoom-close")) return;
      el.setPointerCapture(e.pointerId);   // later events target el, so note what was hit now
      if (!pts.size) { start = [e.clientX, e.clientY]; moved = false; onImg = e.target === img; }
      else moved = true;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
    });
    el.addEventListener("pointermove", (e) => {
      const p = pts.get(e.pointerId);
      if (!p) return;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pts.set(e.pointerId, [e.clientX, e.clientY]);
        const [c, d] = [...pts.values()];
        const mx = (c[0] + d[0]) / 2, my = (c[1] + d[1]) / 2;
        x += mx - (a[0] + b[0]) / 2; y += my - (a[1] + b[1]) / 2;
        zoomAt(mx, my, Math.hypot(c[0] - d[0], c[1] - d[1]) / (Math.hypot(a[0] - b[0], a[1] - b[1]) || 1));
        return;
      }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (!moved && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 6) moved = true;
      if (moved && s > 1) { x += e.clientX - p[0]; y += e.clientY - p[1]; apply(); }
    });
    const up = (e) => {
      if (!pts.delete(e.pointerId) || pts.size || moved || e.type === "pointercancel") return;
      if (!onImg) return el.close();
      if (e.timeStamp - lastTap < 320) {
        lastTap = 0;
        s > 1 ? reset(true) : zoomAt(e.clientX, e.clientY, 2.5, true);
      } else lastTap = e.timeStamp;
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    el.addEventListener("keydown", (e) => {
      const W = el.clientWidth / 2, H = el.clientHeight / 2;
      const pan = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
      if (e.key === "+" || e.key === "=") zoomAt(W, H, 1.5, true);
      else if (e.key === "-") zoomAt(W, H, 1 / 1.5, true);
      else if (e.key === "0") reset(true);
      else if (pan && s > 1) { x += pan[0]; y += pan[1]; apply(true); }
      else return;
      e.preventDefault();
    });
    $(".zoom-close", el).addEventListener("click", () => el.close());
    el.addEventListener("close", () => pts.clear());
    addEventListener("resize", () => el.open && reset());
    return { el, img, reset };
  }

  if (window.HTMLDialogElement) {
    document.addEventListener("click", (e) => {
      const a = e.target.closest(".prose a.diagram");
      const pic = a && $("img", a);
      if (!pic || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      zoom ||= buildZoom();
      zoom.img.alt = pic.alt;
      zoom.img.src = a.href;
      zoom.el.showModal();
      zoom.el.focus();
      zoom.img.decode().catch(() => {}).then(() => zoom.reset());
    }, true);
  }

  /* ---------- boot ------------------------------------------------------ */

  let resizeRaf = 0;
  addEventListener("resize", () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      refreshRefraction();
      if (nav?.hasAttribute("data-open")) fitMenu();   // e.g. the phone was rotated
    });
  });

  onScrollFrame();
  document.fonts?.ready.then(refreshRefraction);
})();
