(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const arrow =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';
  const download =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>';
  const lock =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';

  const linkHTML = (l) =>
    `<a class="link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ${arrow}</a>`;
  const tags = (arr) => `<div class="stack">${arr.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
  const CAT = { ai: "AI & vision", backend: "Backend & systems", mobile: "Mobile" };

  /* Code-built illustrations for featured cards.
     .draw paths trace themselves, .scan sweeps over the frame, .pop items appear after it (delay --pd). */
  const grid = (id) =>
    `<defs><pattern id="g-${id}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="currentColor" stroke-opacity=".06"/></pattern>
     <linearGradient id="sg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e39a52" stop-opacity="0"/><stop offset="1" stop-color="#e39a52" stop-opacity=".22"/></linearGradient></defs>
     <rect width="100%" height="100%" fill="url(#g-${id})"/>`;
  const scan = (id, w = 320) =>
    `<g class="scan"><rect x="0" y="-48" width="${w}" height="48" fill="url(#sg-${id})"/><line x1="0" y1="0" x2="${w}" y2="0"/></g>`;
  const corners = (w = 320, h = 200) =>
    `<path class="v-corner" d="M10 22V10H22 M${w - 22} 10H${w - 10}V22 M${w - 10} ${h - 22}V${h - 10}H${w - 22} M22 ${h - 10}H10V${h - 22}"/>`;

  const VISUALS = {
    dicom: `
      <svg viewBox="0 0 560 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("dicom")}
        <text class="pop v-label" x="20" y="30" style="--pd:100ms">SERIES 3 · LEAD II</text>
        <text class="pop v-label muted" x="540" y="30" text-anchor="end" style="--pd:100ms">DICOM</text>
        <path class="draw v-line" pathLength="1" style="--dd:300ms;--dur:2200ms" d="M0 130 H70 l8 -6 8 6 H110 l6 10 10 -86 10 104 8 -28 H190 l12 -10 12 10 H250 l8 -6 8 6 H290 l6 10 10 -86 10 104 8 -28 H370 l12 -10 12 10 H430 l8 -6 8 6 H470 l6 10 10 -86 10 104 8 -28 H560"/>
        <line class="v-base" x1="0" y1="186" x2="560" y2="186"/>
        <text class="pop v-label muted" x="20" y="206" style="--pd:1800ms">25 mm/s</text>
        <text class="pop v-label muted" x="540" y="206" text-anchor="end" style="--pd:1800ms">10 mm/mV</text>
      </svg>`,
    ear: `
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("ear")}${corners()}
        <path class="draw v-soft" pathLength="1" d="M150 40c38-6 66 20 66 58 0 30-14 42-26 56-10 12-12 26-30 28-20 2-28-14-26-28 2-12 12-18 12-30 0-10-12-14-14-30-2-24 4-50 18-54z"/>
        <path class="draw v-soft faint" pathLength="1" style="--dd:500ms" d="M160 70c18 0 30 12 30 28 0 14-10 20-16 28"/>
        ${scan("ear")}
        <rect class="pop grow v-box" x="120" y="34" width="108" height="156" rx="2" style="--pd:1300ms"/>
        <text class="pop v-tag" x="122" y="28" style="--pd:1450ms">ear 0.97</text>
        <rect class="pop grow v-box ok" x="150" y="150" width="16" height="16" rx="2" style="--pd:1650ms"/>
        <text class="pop v-tag ok" x="172" y="162" style="--pd:1800ms">piercing 0.91</text>
      </svg>`,
    vision: `
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("vision")}${corners()}
        <path class="draw v-zone" pathLength="1" d="M40 150 L120 70 H270 L300 150 Z"/>
        <text class="pop v-tag muted" x="126" y="62" style="--pd:700ms">zone A</text>
        ${scan("vision")}
        <g class="pop grow" style="--pd:1300ms"><rect class="v-box" x="112" y="96" width="26" height="52" rx="2"/><circle class="v-dot" cx="125" cy="104" r="2"/></g>
        <g class="pop grow" style="--pd:1450ms"><rect class="v-box" x="170" y="88" width="24" height="50" rx="2"/><circle class="v-dot" cx="182" cy="96" r="2"/></g>
        <g class="pop grow" style="--pd:1600ms"><rect class="v-box" x="226" y="102" width="26" height="46" rx="2"/><circle class="v-dot" cx="239" cy="110" r="2"/></g>
        <text class="pop v-tag" x="30" y="180" style="--pd:1300ms">people in zone: <tspan class="count" data-to="3">0</tspan></text>
      </svg>`,
    pneumonia: `
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("pn")}${corners()}
        <defs><radialGradient id="cam"><stop offset="0" stop-color="#e39a52" stop-opacity=".6"/><stop offset="1" stop-color="#e39a52" stop-opacity="0"/></radialGradient></defs>
        <path class="draw v-soft" pathLength="1" d="M150 34c-30 4-52 40-54 84-1 30 10 48 26 48 18 0 26-14 28-36z"/>
        <path class="draw v-soft" pathLength="1" d="M170 34c30 4 52 40 54 84 1 30-10 48-26 48-18 0-26-14-28-36z"/>
        <path class="draw v-soft faint" pathLength="1" d="M160 20v150"/>
        ${scan("pn")}
        <ellipse class="pop heat" cx="196" cy="114" rx="38" ry="32" fill="url(#cam)" style="--pd:1300ms"/>
        <text class="pop v-tag" x="30" y="180" style="--pd:1700ms">pneumonia 0.88 · Grad-CAM</text>
      </svg>`,
    skin: `
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("skin")}${corners()}
        <circle class="draw v-soft faint" pathLength="1" cx="160" cy="98" r="78"/>
        <path class="pop v-mask" style="--pd:1400ms" d="M148 50c22-8 48 2 58 20 10 16 4 30 12 44 8 16-6 32-24 34-16 2-26 12-44 6-18-6-34-14-36-34-2-16 6-24 4-38-2-18 14-26 30-32z"/>
        <path class="draw v-soft" pathLength="1" style="--dd:400ms" d="M148 50c22-8 48 2 58 20 10 16 4 30 12 44 8 16-6 32-24 34-16 2-26 12-44 6-18-6-34-14-36-34-2-16 6-24 4-38-2-18 14-26 30-32z"/>
        ${scan("skin")}
        <path class="draw v-line" pathLength="1" style="--dd:1400ms;--dur:900ms" d="M148 50c22-8 48 2 58 20 10 16 4 30 12 44 8 16-6 32-24 34-16 2-26 12-44 6-18-6-34-14-36-34-2-16 6-24 4-38-2-18 14-26 30-32z"/>
        <text class="pop v-tag" x="30" y="180" style="--pd:1900ms">lesion · nevus 0.84</text>
        <text class="pop v-tag muted" x="290" y="180" text-anchor="end" style="--pd:1900ms">DenseNet201</text>
      </svg>`,
    reports: `
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("rep")}${corners()}
        <g class="pop" style="--pd:100ms">
          <rect class="v-doc" x="40" y="62" width="54" height="76" rx="4"/>
          <line class="v-base" x1="40" y1="87" x2="94" y2="87"/><line class="v-base" x1="40" y1="112" x2="94" y2="112"/>
          <circle class="v-dot" cx="84" cy="75" r="2.5"/><circle class="v-dot" cx="84" cy="100" r="2.5"/><circle class="v-dot" cx="84" cy="125" r="2.5"/>
          <text class="v-tag muted" x="67" y="154" text-anchor="middle">server</text>
        </g>
        <path class="draw v-link" pathLength="1" style="--dd:500ms" d="M94 100 C160 100 170 40 222 40"/>
        <path class="draw v-link" pathLength="1" style="--dd:600ms" d="M94 100 C160 100 200 70 262 70"/>
        <path class="draw v-link" pathLength="1" style="--dd:700ms" d="M94 100 C160 100 190 104 236 104"/>
        <path class="draw v-link" pathLength="1" style="--dd:800ms" d="M94 100 C160 100 220 128 282 128"/>
        <path class="draw v-link" pathLength="1" style="--dd:900ms" d="M94 100 C160 100 170 152 214 152"/>
        ${scan("rep")}
        <circle class="pop grow v-node" cx="222" cy="40" r="5" style="--pd:1300ms"/>
        <text class="pop v-tag ok" x="232" y="44" style="--pd:1350ms">BOP</text>
        <circle class="pop grow v-node" cx="262" cy="70" r="5" style="--pd:1400ms"/>
        <circle class="pop grow v-node" cx="236" cy="104" r="5" style="--pd:1500ms"/>
        <text class="pop v-tag ok" x="236" y="122" text-anchor="middle" style="--pd:1550ms">Faysal Bank</text>
        <circle class="pop grow v-node" cx="282" cy="128" r="5" style="--pd:1600ms"/>
        <circle class="pop grow v-node" cx="214" cy="152" r="5" style="--pd:1700ms"/>
        <text class="pop v-tag" x="30" y="180" style="--pd:1900ms">IL reports · 200 OK</text>
        <text class="pop v-tag muted" x="290" y="180" text-anchor="end" style="--pd:1900ms">partner orgs</text>
      </svg>`,
    pdf: `
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${grid("pdf")}${corners()}
        <g class="pop" style="--pd:100ms">
          <path class="v-doc" d="M60 16 H100 L112 28 V82 H60 Z"/>
          <path class="v-base" d="M68 36 H104 M68 46 H104 M68 56 H104 M68 66 H94"/>
          <text class="v-tag muted" x="86" y="100" text-anchor="middle">original</text>
        </g>
        <path class="draw v-line" pathLength="1" style="--dd:500ms;--dur:700ms" d="M126 49 H160 M154 44 L160 49 L154 54"/>
        ${scan("pdf")}
        <g class="pop grow" style="--pd:1200ms">
          <path class="v-doc accent" d="M172 30 H198 L206 38 V72 H172 Z"/>
          <path class="v-base" d="M178 44 H200 M178 51 H200 M178 58 H194"/>
        </g>
        <text class="pop v-tag" x="189" y="100" text-anchor="middle" style="--pd:1300ms">compressed</text>
        <text class="pop v-label muted" x="30" y="124" style="--pd:1400ms">COMPRESS TIME · LOWER IS BETTER</text>
        <text class="pop v-tag" x="30" y="147" style="--pd:1400ms">ours</text>
        <rect class="bar v-bar" x="100" y="140" width="80" height="8" rx="2" style="--bd:1500ms"/>
        <text class="pop v-tag muted" x="30" y="169" style="--pd:1400ms">iLovePDF</text>
        <rect class="bar v-bar muted" x="100" y="162" width="180" height="8" rx="2" style="--bd:1500ms;--bdur:1800ms"/>
      </svg>`,
  };

  /* ---- Hero rotating words ---- */
  const words = $$(".rotator em");
  if (words.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let w = 0;
    setInterval(() => {
      const prev = words[w];
      w = (w + 1) % words.length;
      prev.classList.remove("is-on");
      prev.classList.add("is-out");
      words[w].classList.remove("is-out");
      words[w].classList.add("is-on");
      setTimeout(() => prev.classList.remove("is-out"), 460);
    }, 2400);
  }

  /* ---- WhatsApp form: opens a chat with the message filled in ---- */
  const wa = $("#wa-form");
  if (wa) {
    wa.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = wa.elements.name.value.trim();
      const project = wa.elements.project.value.trim();
      const note = $("#wa-note");
      wa.classList.toggle("is-invalid", !name || !project);
      if (!name || !project) {
        note.textContent = "Please add your name and what you want to build";
        (name ? wa.elements.project : wa.elements.name).focus();
        return;
      }
      note.textContent = "Opening WhatsApp…";
      const msg = `Hi Nouman, I'm ${name}.\n\nI'd like to build: ${project}\n\n(Sent from your portfolio)`;
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }

  /* ---- Static links ---- */
  $("#nav-cv").href = SITE.resume;
  $("#profile-cv").href = SITE.resume;
  $("#hero-gh").href = SITE.github;
  $("#contact-email").href = `mailto:${SITE.email}`;
  $("#year").textContent = new Date().getFullYear();
  $("#stat-projects").textContent = PROJECTS.length;
  $("#stat-models").textContent = MODELS.length;

  const contacts = [
    { label: "WhatsApp", value: "+92 310 5622952", href: `https://wa.me/${SITE.whatsapp}` },
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { label: "GitHub", value: SITE.github.replace("https://", ""), href: SITE.github },
    { label: "LinkedIn", value: "in/nouman-afzal", href: SITE.linkedin },
    SITE.huggingface && { label: "Hugging Face", value: SITE.huggingface.replace("https://", ""), href: SITE.huggingface },
  ].filter(Boolean);
  $("#contact-links").innerHTML =
    contacts
      .map(
        (c) =>
          `<li><a href="${esc(c.href)}" target="_blank" rel="noopener"><span class="cl-k">${esc(c.label)}</span><span class="cl-v">${esc(c.value)}</span>${arrow}</a></li>`
      )
      .join("") +
    `<li><a href="${esc(SITE.resume)}" download><span class="cl-k">Resume</span><span class="cl-v">PDF</span>${download}</a></li>`;

  /* ---- Featured ---- */
  $("#featured").innerHTML = FEATURED.map(
    (p, i) => `
    <article class="feat card reveal ${i === 0 ? "feat-wide" : ""}" style="--d:${i === 0 ? 0 : (i - 1) * 60}ms">
      <div class="feat-visual">${VISUALS[p.id] || ""}</div>
      <div class="feat-body">
        <p class="card-meta"><span>${pad(i + 1)}</span><span>${esc(p.org)} · ${esc(p.year)}</span></p>
        <h3 class="feat-title">${esc(p.title)}</h3>
        <p class="feat-summary">${esc(p.summary)}</p>
        ${i === 0 ? `<ul class="feat-points">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <div class="card-foot">
          ${tags(p.stack)}
          ${p.links.length ? p.links.map(linkHTML).join("") : p.note ? `<span class="note">${lock} ${esc(p.note)}</span>` : ""}
        </div>
      </div>
    </article>`
  ).join("");

  /* ---- Project grid ---- */
  $("#project-count").textContent = PROJECTS.length;
  $("#project-grid").innerHTML = PROJECTS.map(
    (p) => `
    <li class="card proj reveal" data-cat="${esc(p.category)}">
      <p class="card-meta"><span>${esc(CAT[p.category] || p.category)}</span><span>${p.deployed ? '<span class="live"><span class="dot"></span>Deployed</span>' : esc(p.year)}</span></p>
      <h3 class="proj-title">${esc(p.title)}</h3>
      <p class="proj-desc">${esc(p.desc)}</p>
      <div class="card-foot">
        <span class="proj-stack">${p.stack.map(esc).join(" · ")}</span>
        ${p.links.length ? p.links.map(linkHTML).join("") : `<span class="note">${lock} Private</span>`}
      </div>
    </li>`
  ).join("");

  const stagger = () => {
    let n = 0;
    $$(".proj:not([hidden])").forEach((c) => c.style.setProperty("--d", `${(n++ % 3) * 60}ms`));
  };
  stagger();

  $$(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      const f = btn.dataset.filter;
      $$(".proj").forEach((c) => {
        c.hidden = !(f === "all" || c.dataset.cat === f);
        c.classList.add("is-in");
      });
      stagger();
    })
  );

  /* ---- Models ---- */
  $("#model-grid").innerHTML = MODELS.map(
    (m, i) => `
    <div class="card model reveal" style="--d:${i * 60}ms">
      <p class="card-meta"><span>Model ${pad(i + 1)}</span><span>${m.status ? `<span class="live"><span class="dot"></span>${esc(m.status)}</span>` : esc(m.framework)}</span></p>
      <h3 class="proj-title">${esc(m.name)}</h3>
      <p class="proj-desc">${esc(m.task)}</p>
      <dl class="spec">
        <div><dt>Architecture</dt><dd>${esc(m.arch)}</dd></div>
        <div><dt>Data</dt><dd>${esc(m.data)}</dd></div>
        <div><dt>Framework</dt><dd>${esc(m.framework)}</dd></div>
      </dl>
      ${
        m.href
          ? `<a class="btn btn-ghost btn-block" href="${esc(m.href)}" target="_blank" rel="noopener">Download from Hugging Face ${download}</a>`
          : `<a class="btn btn-ghost btn-block" href="mailto:${esc(SITE.email)}?subject=${encodeURIComponent("Model weights: " + m.name)}">Ask for weights ${arrow}</a>`
      }
    </div>`
  ).join("");

  /* ---- Experience ---- */
  $("#experience-list").innerHTML = EXPERIENCE.map(
    (j) => `
    <li class="job reveal">
      <span class="job-period">${esc(j.period)}</span>
      <div class="card job-card">
        <div class="job-head">
          <div>
            <h3 class="job-role">${esc(j.role)}</h3>
            <p class="job-org">${esc(j.org)}</p>
          </div>
          <span class="job-place">${esc(j.place)}</span>
        </div>
        <ul class="job-points">${j.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
    </li>`
  ).join("");

  /* ---- Skills & education ---- */
  $("#skill-grid").innerHTML =
    SKILLS.map(
      (s, i) => `
    <div class="card skill reveal" style="--d:${(i % 3) * 60}ms">
      <p class="card-meta"><span>${pad(i + 1)}</span><span>${s.items.length} skills</span></p>
      <h3 class="proj-title">${esc(s.group)}</h3>
      ${tags(s.items)}
    </div>`
    ).join("") +
    `<div class="card skill edu reveal" style="--d:120ms">
      <p class="card-meta"><span>Education</span></p>
      ${EDUCATION.map(
        (e) => `<div class="edu-item"><div class="edu-degree">${esc(e.degree)}</div><div class="edu-school">${esc(e.school)}</div><div class="edu-meta">${esc(e.period)} · ${esc(e.detail)}</div></div>`
      ).join("")}
    </div>`;

  /* ---- Featured visuals play when 40% visible ---- */
  const vio = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-live");
        vio.unobserve(e.target);
        $$(".count", e.target).forEach((c) => {
          const to = +c.dataset.to;
          let n = 0;
          setTimeout(function tick() {
            c.textContent = ++n;
            if (n < to) setTimeout(tick, 150);
          }, 1350);
        });
      }),
    { threshold: 0.4 }
  );
  $$(".feat-visual").forEach((v) => vio.observe(v));

  /* ---- Reveal on scroll (one time per element) ---- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---- Scroll-linked: progress bar, nav state, timeline fill, active link ---- */
  const nav = $("#nav");
  const sheet = $(".light-sheet");
  const bar = $("#progress-bar");
  const timeline = $("#timeline");
  const fill = $("#timeline-fill");
  const jobs = $$(".job");
  const links = $$(".nav-links a");
  const sections = links.map((a) => $(a.getAttribute("href")));

  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("is-scrolled", y > 8);
    nav.classList.toggle("on-light", sheet.getBoundingClientRect().top <= 64);

    const r = timeline.getBoundingClientRect();
    const mark = vh * 0.6;
    fill.style.transform = `scaleY(${Math.min(1, Math.max(0, (mark - r.top) / r.height))})`;
    jobs.forEach((j) => j.classList.toggle("is-passed", j.getBoundingClientRect().top + 24 < mark));

    let current = -1;
    sections.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top < vh * 0.35) current = i;
    });
    links.forEach((a, i) => a.classList.toggle("is-active", i === current));
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
