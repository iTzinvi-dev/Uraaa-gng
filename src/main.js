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

  if (!fine) return;

  document.documentElement.classList.add("has-cursor");
  const cursor = document.querySelector(".cursor");
  const dot = document.querySelector(".cursor-dot");
  window.addEventListener("pointermove", (event) => {
    const point = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    if (cursor) cursor.style.transform = point;
    if (dot) dot.style.transform = point;
    const hot = event.target instanceof Element && event.target.closest("a, button, .card, .poster");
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

if (app) {
  app.innerHTML = render();
  bind();
}
