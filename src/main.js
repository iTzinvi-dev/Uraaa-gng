import "@fontsource/bebas-neue/400.css";
import "@fontsource/archivo-black/400.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "./style.css";

import { avatarSVG } from "./avatars.js";
import { crew, site } from "./content.js";

const app = document.querySelector("#app");

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char];
  });
}

function color(value) {
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#D8FF3E";
}

function pad(index) {
  return String(index + 1).padStart(2, "0");
}

function letters(word) {
  return [...word].map((letter) => `<span>${esc(letter)}</span>`).join("");
}

function tickerSequence() {
  const unit = crew
    .map((member) => `<span>${esc(member.name)}</span><i aria-hidden="true">✦</i>`)
    .join("");
  return `<div class="ticker-seq">${unit}${unit}</div>`;
}

function card(member, index) {
  const layout = ["lead", "side", "cell"].includes(member.layout) ? member.layout : "cell";
  const founder = member.founder
    ? `<span class="pill">Founder</span>`
    : "";
  return `<article class="card ${layout} reveal" style="--accent:${color(member.accent)};animation-delay:${index * 70}ms" data-name="${esc(member.name)}">
    <div class="avatar">${avatarSVG(member)}</div>
    <div class="card-body">
      <div class="card-kicker"><span class="num">${pad(index)}</span>${founder}</div>
      <h3>${esc(member.name)}</h3>
      <p class="role">${esc(member.role)}</p>
      <p class="bio">${esc(member.bio)}</p>
    </div>
  </article>`;
}

function sceneSVG(name) {
  const scenes = {
    couch: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#16130f"/>
      <rect x="18" y="22" width="70" height="54" fill="#241c16"/>
      <circle cx="148" cy="42" r="14" fill="#f4efe6" opacity=".85"/>
      <rect x="28" y="118" width="144" height="46" rx="8" fill="#d8ff3e"/>
      <rect x="40" y="108" width="28" height="28" rx="6" fill="#f4efe6"/>
      <rect x="132" y="108" width="28" height="28" rx="6" fill="#f4efe6"/>
      <rect x="86" y="132" width="22" height="34" rx="3" fill="#141406"/>
      <circle cx="97" cy="140" r="3" fill="#ff2f78"/>
    </svg>`,
    signal: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#120c10"/>
      <circle cx="100" cy="100" r="64" fill="none" stroke="#ff2f78" stroke-width="2" opacity=".35"/>
      <circle cx="100" cy="100" r="42" fill="none" stroke="#ff2f78" stroke-width="2" opacity=".6"/>
      <circle cx="100" cy="100" r="18" fill="#ff2f78"/>
      <rect x="148" y="36" width="28" height="46" rx="4" fill="#f4efe6"/>
      <rect x="154" y="42" width="16" height="24" fill="#141406"/>
      <circle cx="162" cy="74" r="2" fill="#d8ff3e"/>
    </svg>`,
    game: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#10140c"/>
      <rect x="28" y="78" width="144" height="58" rx="26" fill="#d8ff3e"/>
      <circle cx="68" cy="107" r="7" fill="#141406"/>
      <circle cx="132" cy="100" r="5" fill="#ff2f78"/>
      <circle cx="148" cy="114" r="5" fill="#141406"/>
      <path d="M92 40h16l8 22H84z" fill="#f4efe6"/>
      <rect x="78" y="148" width="44" height="10" fill="#ff2f78"/>
    </svg>`,
    plan: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#14160f"/>
      <g transform="rotate(-8 100 110)">
        <rect x="42" y="36" width="116" height="132" fill="#f4efe6"/>
        <path d="M58 68h84M58 86h70M58 104h76M58 122h48" stroke="#141406" stroke-width="3"/>
        <circle cx="128" cy="128" r="12" fill="none" stroke="#ff2f78" stroke-width="3"/>
      </g>
    </svg>`,
    bill: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#16120e"/>
      <path d="M62 24h76l8 14v128l-12-8-12 8-12-8-12 8-12-8-12 8V38z" fill="#f4efe6"/>
      <path d="M78 62h44M78 78h36M78 94h40M78 110h28" stroke="#141406" stroke-width="3"/>
      <rect x="78" y="124" width="44" height="12" fill="#d8ff3e"/>
    </svg>`,
    door: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#0e1418"/>
      <circle cx="146" cy="42" r="16" fill="#f4efe6"/>
      <circle cx="154" cy="40" r="14" fill="#0e1418"/>
      <rect x="58" y="48" width="64" height="120" fill="#1c2420"/>
      <path d="M70 56h40v104H70z" fill="#8ef0c8"/>
      <circle cx="100" cy="112" r="3" fill="#141406"/>
      <rect x="46" y="168" width="108" height="8" fill="#f4efe6" opacity=".35"/>
    </svg>`,
  };
  return scenes[name] || scenes.couch;
}

function joke(item, index) {
  return `<article class="slip reveal" style="animation-delay:${index * 50}ms">
    <p class="slip-tag">${esc(item.tag)}</p>
    <h3>${esc(item.who)}</h3>
    <p>${esc(item.line)}</p>
  </article>`;
}

function tilt(value) {
  return /^-?\d+(\.\d+)?deg$/.test(value) ? value : "0deg";
}

function polaroid(item, index) {
  const scene = ["couch", "signal", "game", "plan", "bill", "door"].includes(item.scene)
    ? item.scene
    : "couch";
  return `<figure class="polaroid reveal" style="--tilt:${tilt(item.tilt)};animation-delay:${index * 60}ms">
    <div class="polaroid-shot">${sceneSVG(scene)}</div>
    <figcaption>
      <strong>${esc(item.caption)}</strong>
      <span>${esc(item.detail)}</span>
    </figcaption>
  </figure>`;
}

function poster(item, index) {
  return `<article class="poster art-${esc(item.art)} reveal" style="animation-delay:${index * 60}ms">
    <div class="poster-art" aria-hidden="true"></div>
    <p class="poster-index">${pad(index)}</p>
    <h3>${esc(item.word)}</h3>
    <p>${esc(item.line)}</p>
  </article>`;
}

function render() {
  const nav = site.nav
    .map((item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`)
    .join("");
  const socials = site.socials
    .map((item) => {
      const external = /^https?:/i.test(item.href);
      const attrs = external ? ` target="_blank" rel="noopener noreferrer"` : "";
      return `<a class="social" href="${esc(item.href)}"${attrs}>${esc(item.label)}</a>`;
    })
    .join("");
  const principles = site.principles
    .map(
      (item) =>
        `<li><b>${esc(item.num)}</b><span>${esc(item.label)}</span></li>`,
    )
    .join("");
  const paragraphs = site.story.paragraphs
    .map((paragraph) => `<p>${esc(paragraph)}</p>`)
    .join("");

  return `<div class="noise" aria-hidden="true"></div>
    <div class="progress" aria-hidden="true"></div>
    <a class="skip" href="#figures">Skip to the crew</a>
    <header class="nav">
      <a class="brand" href="#top" aria-label="URAA home">
        <span class="brand-badge" aria-hidden="true">U</span>
        <span>URAA</span>
      </a>
      <p class="clock"><span class="pulse" aria-hidden="true"></span><span data-clock>DAC --:--:--</span></p>
      <nav class="nav-links" aria-label="Sections">${nav}</nav>
    </header>
    <main>
      <section class="hero" id="top">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="hero-glow alt" aria-hidden="true"></div>
        <p class="spine">${esc(site.spine)}</p>
        <p class="kicker">${site.kicker.map((item) => `<span>${esc(item)}</span>`).join("")}</p>
        <div class="hero-stage">
          <h1 class="wordmark" aria-label="${esc(site.name)}">${letters(site.name)}</h1>
          <div class="hero-aside">
            <div class="seal" aria-hidden="true">
              <svg class="seal-spin" viewBox="0 0 120 120">
                <defs>
                  <path id="sealpath" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/>
                </defs>
                <text fill="currentColor">
                  <textPath href="#sealpath">${esc(site.seal)}</textPath>
                </text>
              </svg>
              <div class="seal-core">OG</div>
            </div>
            <p class="bangla" lang="bn">${esc(site.bangla)}</p>
            <p class="tagline">${esc(site.tagline)}</p>
            <p class="dek">${esc(site.dek)}</p>
            <div class="hero-actions">
              <a class="btn" href="#figures">${esc(site.cta)} <span class="arrow" aria-hidden="true">→</span></a>
              <a class="text-link" href="#story">${esc(site.ctaSecondary)}</a>
            </div>
          </div>
        </div>
        <div class="ticker" aria-hidden="true">
          <div class="ticker-track">${tickerSequence()}${tickerSequence()}</div>
        </div>
      </section>

      <section class="figures" id="figures">
        <header class="section-head">
          <p class="index">${esc(site.figures.index)}</p>
          <div class="section-head-row">
            <h2>${esc(site.figures.title)} <em>${esc(site.figures.titleEm)}</em></h2>
            <p class="lede">${esc(site.figures.lede)}</p>
          </div>
        </header>
        <div class="cards">${crew.map(card).join("")}</div>
      </section>

      <section class="story" id="story">
        <header class="section-head">
          <p class="index">${esc(site.story.index)}</p>
          <div class="section-head-row">
            <h2>${esc(site.story.title)} <em>${esc(site.story.titleEm)}</em></h2>
          </div>
        </header>
        <div class="story-grid">
          <blockquote class="pull reveal">“${esc(site.story.pull)}”</blockquote>
          <div class="prose reveal">${paragraphs}</div>
        </div>
        <ul class="stats" aria-label="Crew marks">${principles}</ul>
      </section>

      <section class="chant" aria-label="Crew rule">
        <p>${esc(site.chant)}</p>
      </section>

      <section class="vibe" id="vibe">
        <header class="section-head">
          <p class="index">${esc(site.vibe.index)}</p>
          <div class="section-head-row">
            <h2>${esc(site.vibe.title)} <em>${esc(site.vibe.titleEm)}</em></h2>
            <p class="lede">${esc(site.vibe.hint)}</p>
          </div>
        </header>
        <div class="reel" tabindex="0" aria-label="Vibe reel">
          ${site.vibe.posters.map(poster).join("")}
        </div>
      </section>

      <section class="lore" id="lore">
        <header class="section-head">
          <p class="index">${esc(site.lore.index)}</p>
          <div class="section-head-row">
            <h2>${esc(site.lore.title)} <em>${esc(site.lore.titleEm)}</em></h2>
            <p class="lede">${esc(site.lore.lede)} <span class="whisper">${esc(site.lore.hint)}</span></p>
          </div>
        </header>
        <div class="slips">${site.lore.jokes.map(joke).join("")}</div>
        <div class="wall-head">
          <p class="index">${esc(site.lore.wall.kicker)}</p>
          <p class="lede">${esc(site.lore.wall.note)}</p>
        </div>
        <div class="wall">${site.lore.wall.shots.map(polaroid).join("")}</div>
      </section>
    </main>
    <footer class="footer" id="footer">
      <p class="index">${esc(site.footer.index)}</p>
      <p class="signoff">${esc(site.footer.signoff)} <em>${esc(site.footer.signoffEm)}</em></p>
      <p class="footer-line">${esc(site.footer.line)}</p>
      <p class="giant" aria-hidden="true">${esc(site.name)}</p>
      <p class="bangla footer-bangla" lang="bn">${esc(site.footer.bangla)}</p>
      <div class="footer-bottom">
        <nav class="socials" aria-label="Social links">${socials}</nav>
        <p class="fine">© <span data-year></span> Uraa · ${esc(site.footer.note)}</p>
      </div>
    </footer>
    <div class="cursor" aria-hidden="true"></div>
    <div class="cursor-dot" aria-hidden="true"></div>`;
}

function bind() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      clock.textContent = `DAC ${format.format(new Date())}`;
    };
    tick();
    window.setInterval(tick, 1000);
  }

  document.title = `${site.name} — ${site.tagline}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", site.description);

  const reveals = [...document.querySelectorAll(".reveal")].filter(
    (node) => !node.classList.contains("poster"),
  );
  const markIn = (nodes) => nodes.forEach((node) => node.classList.add("in"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
    reveals.forEach((node) => observer.observe(node));

    const reel = document.querySelector(".reel");
    if (reel) {
      const reelObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          markIn([...reel.querySelectorAll(".poster")]);
          reelObserver.disconnect();
        },
        { threshold: 0.15 },
      );
      reelObserver.observe(reel);
    }
  } else {
    markIn([...document.querySelectorAll(".reveal")]);
  }

  const progress = document.querySelector(".progress");
  const nav = document.querySelector(".nav");
  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const amount = height > 0 ? window.scrollY / height : 0;
      if (progress) progress.style.transform = `scaleX(${amount})`;
      nav?.classList.toggle("scrolled", window.scrollY > 8);
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const reel = document.querySelector(".reel");
  if (reel && fine) {
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    reel.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") return;
      dragging = true;
      startX = event.clientX;
      startLeft = reel.scrollLeft;
      reel.classList.add("dragging");
    });
    window.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      reel.scrollLeft = startLeft - (event.clientX - startX);
    });
    window.addEventListener("pointerup", () => {
      dragging = false;
      reel.classList.remove("dragging");
    });
  }

  bindEgg();

  if (!fine) return;

  document.documentElement.classList.add("has-cursor");
  const cursor = document.querySelector(".cursor");
  const dot = document.querySelector(".cursor-dot");
  window.addEventListener("pointermove", (event) => {
    const point = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    if (cursor) cursor.style.transform = point;
    if (dot) dot.style.transform = point;
    const hot = event.target instanceof Element && event.target.closest("a, button, .card, .poster, .polaroid, .wordmark");
    cursor?.classList.toggle("hot", Boolean(hot));
    const px = (event.clientX / window.innerWidth - 0.5).toFixed(4);
    const py = (event.clientY / window.innerHeight - 0.5).toFixed(4);
    document.documentElement.style.setProperty("--px", px);
    document.documentElement.style.setProperty("--py", py);
  });

  document.querySelectorAll(".card").forEach((cardNode) => {
    cardNode.addEventListener("pointermove", (event) => {
      const rect = cardNode.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cardNode.style.transform = `translateY(-8px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    });
    cardNode.addEventListener("pointerleave", () => {
      cardNode.style.transform = "";
    });
  });
}

function bindEgg() {
  const secret = String(site.egg?.secret || "uraa").toLowerCase();
  let buffer = "";
  let cooling = false;

  const burst = () => {
    if (cooling) return;
    cooling = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layer = document.createElement("div");
    layer.className = "egg-layer";
    if (!reduce) {
      (site.egg?.bits || []).forEach((bit, index) => {
        const chip = document.createElement("span");
        chip.className = "egg-bit";
        chip.setAttribute("aria-hidden", "true");
        chip.textContent = bit;
        chip.style.left = `${6 + ((index * 19) % 86)}%`;
        chip.style.animationDelay = `${(index % 7) * 0.07}s`;
        chip.style.fontSize = `${1.05 + (index % 3) * 0.4}rem`;
        if (index % 2) chip.style.color = "#ff2f78";
        layer.appendChild(chip);
      });
    }
    const toast = document.createElement("p");
    toast.className = "egg-toast";
    toast.setAttribute("role", "status");
    toast.textContent = site.egg?.toast || "ashtesi bro.";
    layer.appendChild(toast);
    document.body.appendChild(layer);
    window.setTimeout(() => {
      layer.remove();
      cooling = false;
    }, reduce ? 1400 : 2300);
  };

  document.querySelector(".brand")?.addEventListener("click", burst);
  document.querySelector(".wordmark")?.addEventListener("click", burst);
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1) return;
    buffer = (buffer + event.key.toLowerCase()).slice(-secret.length);
    if (buffer === secret) burst();
  });
}

if (app) {
  app.innerHTML = render();
  bind();
}
