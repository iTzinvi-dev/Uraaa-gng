(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return/^#[0-9a-fA-F]{6}$/.test(e)?e:`#D8FF3E`}function t(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&apos;`})[e])}function n(e){return`<path d="M34 78V60H52M188 60h18v18M206 162v18h-18M52 180H34v-18" fill="none" stroke="${e}" stroke-width="1.5" opacity="0.9"/>`}function r(r,i){let a=e(r.accent),o=t(r.name).replace(/[^a-z0-9]/gi,``)||`crew`;return`<svg viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="bg-${o}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#17171b"/>
        <stop offset="100%" stop-color="#08080a"/>
      </linearGradient>
      <radialGradient id="glow-${o}" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stop-color="${a}" stop-opacity="0.22"/>
        <stop offset="70%" stop-color="${a}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="240" height="240" fill="url(#bg-${o})"/>
    <rect width="240" height="240" fill="url(#glow-${o})"/>
    ${i(a,o)}
    ${n(a)}
  </svg>`}var i={signal(e){return r(e,e=>`
      <circle cx="120" cy="118" r="78" fill="none" stroke="${e}" stroke-width="1" opacity="0.28"/>
      <circle cx="120" cy="118" r="50" fill="none" stroke="${e}" stroke-width="1.25" opacity="0.7"/>
      <circle cx="120" cy="118" r="16" fill="none" stroke="#f4efe6" stroke-width="1.4"/>
      <circle cx="120" cy="118" r="3.5" fill="${e}"/>
      <path d="M120 36v28M120 172v28M38 118h28M174 118h28" stroke="${e}" stroke-width="1" opacity="0.55"/>
      <path d="M46 154h18l8-28 10 46 12-62 10 44h62" fill="none" stroke="#f4efe6" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    `)},plan(e){return r(e,e=>`
      <path d="M32 52h176M32 92h176M32 132h176M32 172h120" stroke="${e}" stroke-width="0.8" opacity="0.28"/>
      <rect x="48" y="68" width="92" height="70" fill="none" stroke="${e}" stroke-width="1.6"/>
      <rect x="86" y="98" width="104" height="58" fill="none" stroke="#f4efe6" stroke-width="1.4"/>
      <circle cx="168" cy="78" r="14" fill="none" stroke="${e}" stroke-width="1.4"/>
      <path d="M48 68v-12M140 68v-12M48 138h-12M86 156h-12" stroke="${e}" stroke-width="1" opacity="0.7"/>
      <rect x="168" y="122" width="16" height="16" fill="${e}"/>
    `)},burst(e){return r(e,e=>`
        ${Array.from({length:14},(t,n)=>{let r=n/14*Math.PI*2-Math.PI/2,i=n%2==0?96:62;return`<line x1="120" y1="118" x2="${(120+Math.cos(r)*i).toFixed(1)}" y2="${(118+Math.sin(r)*i).toFixed(1)}" stroke="${e}" stroke-width="1.35" opacity="${n%2==0?.95:.35}"/>`}).join(``)}
        <polygon points="120,62 156,146 84,146" fill="${e}"/>
        <polygon points="120,86 140,132 100,132" fill="#08080a"/>
      `)},orbit(e){return r(e,e=>`
      <circle cx="96" cy="112" r="58" fill="none" stroke="#f4efe6" stroke-width="1.5" opacity="0.85"/>
      <circle cx="148" cy="124" r="48" fill="none" stroke="${e}" stroke-width="1.6"/>
      <circle cx="122" cy="118" r="6" fill="${e}"/>
      <path d="M36 168H204" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 168H204" stroke="#08080a" stroke-width="1.2"/>
    `)},archive(e){return r(e,e=>{let t=[],n=new Set([0,3,6,9,11,14,16,19]);for(let r=0;r<4;r+=1)for(let i=0;i<5;i+=1){let a=r*5+i,o=40+i*34,s=48+r*34,c=n.has(a);t.push(`<rect x="${o}" y="${s}" width="24" height="24" rx="2" fill="${c?e:`none`}" stroke="${c?e:`#f4efe6`}" stroke-width="1" opacity="${c?.95:.45}"/>`)}return t.join(``)})},moon(e){return r(e,(e,t)=>`
      <mask id="moon-${t}">
        <rect width="240" height="240" fill="white"/>
        <circle cx="148" cy="96" r="52" fill="black"/>
      </mask>
      <circle cx="108" cy="118" r="64" fill="#f4efe6" mask="url(#moon-${t})"/>
      <circle cx="108" cy="118" r="78" fill="none" stroke="${e}" stroke-width="1" opacity="0.7"/>
      <circle cx="184" cy="58" r="2.4" fill="${e}"/>
      <circle cx="202" cy="86" r="1.6" fill="#f4efe6"/>
      <circle cx="176" cy="40" r="1.3" fill="${e}"/>
      <circle cx="196" cy="132" r="1.8" fill="${e}"/>
    `)}};function a(e){return(i[e.motif]||i.signal)(e)}var o=[{name:`invi`,role:`The Signal`,bio:`Founded Uraa, named it like a shout, and still picks up when the crew calls.`,initials:`IV`,accent:`#FF2F78`,motif:`signal`,layout:`lead`,founder:!0},{name:`FHT`,role:`Night Architect`,bio:`Sketches the plan, then lets everyone believe the night invented itself.`,initials:`FHT`,accent:`#D8FF3E`,motif:`plan`,layout:`side`},{name:`rage`,role:`Live Wire`,bio:`Walks in already electric, and pulls the whole crew up to that voltage.`,initials:`RG`,accent:`#FF4B2B`,motif:`burst`,layout:`cell`},{name:`Ratul`,role:`Steady Hand`,bio:`The calm voice that keeps a loud circle from spinning out.`,initials:`RT`,accent:`#F3EBDD`,motif:`orbit`,layout:`cell`},{name:`amirun`,role:`Lore Keeper`,bio:`Quotes a joke from years ago with the exact night still attached.`,initials:`AM`,accent:`#FFB020`,motif:`archive`,layout:`cell`},{name:`waamu`,role:`Midnight Shift`,bio:`If the hangout has a second act, waamu is already holding the door.`,initials:`W`,accent:`#8EF0C8`,motif:`moon`,layout:`cell`}],s={name:`URAA`,tagline:`Six names. One frequency.`,dek:`A young Bangladeshi crew. Chosen family, said out loud.`,bangla:`আমরা আছি।`,description:`Uraa is a young Bangladeshi crew of six — invi, FHT, rage, Ratul, amirun, and waamu. Same loyalty, one frequency.`,kicker:[`Dhaka`,`Crew of six`,`Never on mute`],seal:`URAA · FOREVER · SHOW UP · STAY LOUD · `,spine:`Crew no. 06 — Dhaka`,cta:`Meet the six`,ctaSecondary:`Our story`,figures:{index:`02 — Key Figures`,title:`The public`,titleEm:`six.`,lede:`Nicknames on the record. The rest of the lore stays in the chat, where it belongs.`},story:{index:`03 — Our Story`,title:`The night we stopped`,titleEm:`leaving.`,pull:`Not a brand. A bond with a banner.`,paragraphs:[`Uraa started as a refusal. invi would not let a good circle thin out — the first text, the late call, the decision that a friendship this steady deserved a name. The name stuck. So did everyone who answered it.`,`Six of them are public about it. FHT makes a night feel designed. rage brings the voltage without making it careless. Ratul is the steady hand when the group chat starts typing in capitals. amirun keeps the lore: the callbacks, the codenames, the Tuesdays that turned into legend. waamu holds the hours after the city decides it is done.`,`They are young and Bangladeshi, with Dhaka in the timing, the humor, and the way a loose plan becomes a gathering. The rule fits on a sticker. Be there. Stay loud for each other. Don't ghost the chat.`]},principles:[{num:`06`,label:`On the record`},{num:`01`,label:`Founder`},{num:`∞`,label:`Loyalty`},{num:`00`,label:`Ghosting`}],chant:`Show up. Stay loud. Don't ghost the chat.`,vibe:{index:`04 — The Vibe`,title:`How it feels`,titleEm:`in the room.`,hint:`Swipe the reel`,posters:[{art:`rings`,word:`Frequency`,line:`Call once. The line is already open.`},{art:`stripes`,word:`Loyalty`,line:`Chosen on purpose. Kept on purpose.`},{art:`burst`,word:`Volume`,line:`The room gets louder. The care doesn't get smaller.`},{art:`eclipse`,word:`After Hours`,line:`The best chapter starts when the plan runs out.`},{art:`bars`,word:`No Ghosting`,line:`Seen is not a reply. This crew replies.`},{art:`mesh`,word:`Dhaka Heat`,line:`The city is in the timing and the jokes.`},{art:`moon`,word:`Full Crew`,line:`Six seats. Showing up is the whole culture.`},{art:`stamp`,word:`Forever`,line:`This name does not expire.`}]},lore:{index:`05 — Gang Lore`,title:`Inside the`,titleEm:`chat.`,lede:`Running gags from a crew that answers. Nobody is the villain. Everybody is late at least once.`,hint:`Tap the URAA mark. Or type the name.`,jokes:[{tag:`01:47`,who:`invi`,line:`The phone rings once. invi is already mid-sentence, like the crew just walked back into a conversation that never hung up.`},{tag:`On my way`,who:`the sofa`,line:`“On my way.” Shoes are by the door. The person is still horizontal. Ashtesi, theoretically.`},{tag:`Last game`,who:`rage`,line:`rage says last game like a promise. The lobby hears “ar ekta” and understands the sun is on its own.`},{tag:`The plan`,who:`FHT`,line:`FHT sends times, a pin, and a backup pin. Six replies say “ashtesi bro.” Six different clocks actually arrive.`},{tag:`The bill`,who:`Ratul`,line:`The bill hits the table. Before the awkward reach starts, Ratul has split it so the night stays easy.`},{tag:`The archive`,who:`amirun`,line:`amirun quotes a bit from a Tuesday nobody else dated. The chat goes feral, because the lore was filed correctly.`},{tag:`The door`,who:`waamu`,line:`Goodbyes start at midnight. waamu is still on the door like the night signed something. The crew stays. Obviously.`},{tag:`The chat`,who:`all six`,line:`Three topics, one voice note, and somebody asking who is actually outside. That is not chaos. That is the house style.`}],wall:{kicker:`The wall`,note:`No camera roll. Just the scenes this crew keeps retelling.`,shots:[{scene:`couch`,tilt:`-2.4deg`,caption:`On my way`,detail:`Sent from the sofa. Shoes: a theory. ETA: ashtesi.`},{scene:`signal`,tilt:`1.8deg`,caption:`One ring`,detail:`invi already picked up. The story was in progress.`},{scene:`game`,tilt:`-1.6deg`,caption:`Last game`,detail:`rage, officially. The lobby heard ar ekta.`},{scene:`plan`,tilt:`2.2deg`,caption:`Napkin plan`,detail:`FHT timed it. The crew freestyled the arrival.`},{scene:`bill`,tilt:`-1.2deg`,caption:`Split clean`,detail:`Ratul did the math. amirun will remember the total.`},{scene:`door`,tilt:`2deg`,caption:`Still here`,detail:`waamu has the door. The goodbye can wait.`}]}},egg:{secret:`uraa`,toast:`ashtesi bro.`,bits:[`URAA`,`ashtesi`,`ar ekta`,`last game`,`on my way`,`invi`,`FHT`,`rage`,`Ratul`,`amirun`,`waamu`]},footer:{index:`06 — Sign-off`,signoff:`Uraa`,signoffEm:`forever.`,line:`If the group chat goes quiet, it isn't us.`,bangla:`চিরকাল।`,note:`A crew, not a corporation.`},nav:[{label:`Figures`,href:`#figures`},{label:`Story`,href:`#story`},{label:`Vibe`,href:`#vibe`},{label:`Lore`,href:`#lore`}],socials:[{label:`Instagram / Insta group`,href:`https://ig.me/j/Aba0mbhTpqccV5Er/`}]},c=document.querySelector(`#app`);function l(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function u(e){return/^#[0-9a-fA-F]{6}$/.test(e)?e:`#D8FF3E`}function d(e){return String(e+1).padStart(2,`0`)}function f(e){return[...e].map(e=>`<span>${l(e)}</span>`).join(``)}function p(){let e=o.map(e=>`<span>${l(e.name)}</span><i aria-hidden="true">✦</i>`).join(``);return`<div class="ticker-seq">${e}${e}</div>`}function m(e,t){let n=[`lead`,`side`,`cell`].includes(e.layout)?e.layout:`cell`,r=e.founder?`<span class="pill">Founder</span>`:``;return`<article class="card ${n} reveal" style="--accent:${u(e.accent)};animation-delay:${t*70}ms" data-name="${l(e.name)}">
    <div class="avatar">${a(e)}</div>
    <div class="card-body">
      <div class="card-kicker"><span class="num">${d(t)}</span>${r}</div>
      <h3>${l(e.name)}</h3>
      <p class="role">${l(e.role)}</p>
      <p class="bio">${l(e.bio)}</p>
    </div>
  </article>`}function h(e){let t={couch:`<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#16130f"/>
      <rect x="18" y="22" width="70" height="54" fill="#241c16"/>
      <circle cx="148" cy="42" r="14" fill="#f4efe6" opacity=".85"/>
      <rect x="28" y="118" width="144" height="46" rx="8" fill="#d8ff3e"/>
      <rect x="40" y="108" width="28" height="28" rx="6" fill="#f4efe6"/>
      <rect x="132" y="108" width="28" height="28" rx="6" fill="#f4efe6"/>
      <rect x="86" y="132" width="22" height="34" rx="3" fill="#141406"/>
      <circle cx="97" cy="140" r="3" fill="#ff2f78"/>
    </svg>`,signal:`<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#120c10"/>
      <circle cx="100" cy="100" r="64" fill="none" stroke="#ff2f78" stroke-width="2" opacity=".35"/>
      <circle cx="100" cy="100" r="42" fill="none" stroke="#ff2f78" stroke-width="2" opacity=".6"/>
      <circle cx="100" cy="100" r="18" fill="#ff2f78"/>
      <rect x="148" y="36" width="28" height="46" rx="4" fill="#f4efe6"/>
      <rect x="154" y="42" width="16" height="24" fill="#141406"/>
      <circle cx="162" cy="74" r="2" fill="#d8ff3e"/>
    </svg>`,game:`<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#10140c"/>
      <rect x="28" y="78" width="144" height="58" rx="26" fill="#d8ff3e"/>
      <circle cx="68" cy="107" r="7" fill="#141406"/>
      <circle cx="132" cy="100" r="5" fill="#ff2f78"/>
      <circle cx="148" cy="114" r="5" fill="#141406"/>
      <path d="M92 40h16l8 22H84z" fill="#f4efe6"/>
      <rect x="78" y="148" width="44" height="10" fill="#ff2f78"/>
    </svg>`,plan:`<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#14160f"/>
      <g transform="rotate(-8 100 110)">
        <rect x="42" y="36" width="116" height="132" fill="#f4efe6"/>
        <path d="M58 68h84M58 86h70M58 104h76M58 122h48" stroke="#141406" stroke-width="3"/>
        <circle cx="128" cy="128" r="12" fill="none" stroke="#ff2f78" stroke-width="3"/>
      </g>
    </svg>`,bill:`<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#16120e"/>
      <path d="M62 24h76l8 14v128l-12-8-12 8-12-8-12 8-12-8-12 8V38z" fill="#f4efe6"/>
      <path d="M78 62h44M78 78h36M78 94h40M78 110h28" stroke="#141406" stroke-width="3"/>
      <rect x="78" y="124" width="44" height="12" fill="#d8ff3e"/>
    </svg>`,door:`<svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#0e1418"/>
      <circle cx="146" cy="42" r="16" fill="#f4efe6"/>
      <circle cx="154" cy="40" r="14" fill="#0e1418"/>
      <rect x="58" y="48" width="64" height="120" fill="#1c2420"/>
      <path d="M70 56h40v104H70z" fill="#8ef0c8"/>
      <circle cx="100" cy="112" r="3" fill="#141406"/>
      <rect x="46" y="168" width="108" height="8" fill="#f4efe6" opacity=".35"/>
    </svg>`};return t[e]||t.couch}function g(e,t){return`<article class="slip reveal" style="animation-delay:${t*50}ms">
    <p class="slip-tag">${l(e.tag)}</p>
    <h3>${l(e.who)}</h3>
    <p>${l(e.line)}</p>
  </article>`}function _(e){return/^-?\d+(\.\d+)?deg$/.test(e)?e:`0deg`}function v(e,t){let n=[`couch`,`signal`,`game`,`plan`,`bill`,`door`].includes(e.scene)?e.scene:`couch`;return`<figure class="polaroid reveal" style="--tilt:${_(e.tilt)};animation-delay:${t*60}ms">
    <div class="polaroid-shot">${h(n)}</div>
    <figcaption>
      <strong>${l(e.caption)}</strong>
      <span>${l(e.detail)}</span>
    </figcaption>
  </figure>`}function y(e,t){return`<article class="poster art-${l(e.art)} reveal" style="animation-delay:${t*60}ms">
    <div class="poster-art" aria-hidden="true"></div>
    <p class="poster-index">${d(t)}</p>
    <h3>${l(e.word)}</h3>
    <p>${l(e.line)}</p>
  </article>`}function b(){let e=s.nav.map(e=>`<a href="${l(e.href)}">${l(e.label)}</a>`).join(``),t=s.socials.map(e=>{let t=/^https?:/i.test(e.href)?` target="_blank" rel="noopener noreferrer"`:``;return`<a class="social" href="${l(e.href)}"${t}>${l(e.label)}</a>`}).join(``),n=s.principles.map(e=>`<li><b>${l(e.num)}</b><span>${l(e.label)}</span></li>`).join(``),r=s.story.paragraphs.map(e=>`<p>${l(e)}</p>`).join(``);return`<div class="noise" aria-hidden="true"></div>
    <div class="progress" aria-hidden="true"></div>
    <a class="skip" href="#figures">Skip to the crew</a>
    <header class="nav">
      <a class="brand" href="#top" aria-label="URAA home">
        <span class="brand-badge" aria-hidden="true">U</span>
        <span>URAA</span>
      </a>
      <p class="clock"><span class="pulse" aria-hidden="true"></span><span data-clock>DAC --:--:--</span></p>
      <nav class="nav-links" aria-label="Sections">${e}</nav>
    </header>
    <main>
      <section class="hero" id="top">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="hero-glow alt" aria-hidden="true"></div>
        <p class="spine">${l(s.spine)}</p>
        <p class="kicker">${s.kicker.map(e=>`<span>${l(e)}</span>`).join(``)}</p>
        <div class="hero-stage">
          <h1 class="wordmark" aria-label="${l(s.name)}">${f(s.name)}</h1>
          <div class="hero-aside">
            <div class="seal" aria-hidden="true">
              <svg class="seal-spin" viewBox="0 0 120 120">
                <defs>
                  <path id="sealpath" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/>
                </defs>
                <text fill="currentColor">
                  <textPath href="#sealpath">${l(s.seal)}</textPath>
                </text>
              </svg>
              <div class="seal-core">OG</div>
            </div>
            <p class="bangla" lang="bn">${l(s.bangla)}</p>
            <p class="tagline">${l(s.tagline)}</p>
            <p class="dek">${l(s.dek)}</p>
            <div class="hero-actions">
              <a class="btn" href="#figures">${l(s.cta)} <span class="arrow" aria-hidden="true">→</span></a>
              <a class="text-link" href="#story">${l(s.ctaSecondary)}</a>
            </div>
          </div>
        </div>
        <div class="ticker" aria-hidden="true">
          <div class="ticker-track">${p()}${p()}</div>
        </div>
      </section>

      <section class="figures" id="figures">
        <header class="section-head">
          <p class="index">${l(s.figures.index)}</p>
          <div class="section-head-row">
            <h2>${l(s.figures.title)} <em>${l(s.figures.titleEm)}</em></h2>
            <p class="lede">${l(s.figures.lede)}</p>
          </div>
        </header>
        <div class="cards">${o.map(m).join(``)}</div>
      </section>

      <section class="story" id="story">
        <header class="section-head">
          <p class="index">${l(s.story.index)}</p>
          <div class="section-head-row">
            <h2>${l(s.story.title)} <em>${l(s.story.titleEm)}</em></h2>
          </div>
        </header>
        <div class="story-grid">
          <blockquote class="pull reveal">“${l(s.story.pull)}”</blockquote>
          <div class="prose reveal">${r}</div>
        </div>
        <ul class="stats" aria-label="Crew marks">${n}</ul>
      </section>

      <section class="chant" aria-label="Crew rule">
        <p>${l(s.chant)}</p>
      </section>

      <section class="vibe" id="vibe">
        <header class="section-head">
          <p class="index">${l(s.vibe.index)}</p>
          <div class="section-head-row">
            <h2>${l(s.vibe.title)} <em>${l(s.vibe.titleEm)}</em></h2>
            <p class="lede">${l(s.vibe.hint)}</p>
          </div>
        </header>
        <div class="reel" tabindex="0" aria-label="Vibe reel">
          ${s.vibe.posters.map(y).join(``)}
        </div>
      </section>

      <section class="lore" id="lore">
        <header class="section-head">
          <p class="index">${l(s.lore.index)}</p>
          <div class="section-head-row">
            <h2>${l(s.lore.title)} <em>${l(s.lore.titleEm)}</em></h2>
            <p class="lede">${l(s.lore.lede)} <span class="whisper">${l(s.lore.hint)}</span></p>
          </div>
        </header>
        <div class="slips">${s.lore.jokes.map(g).join(``)}</div>
        <div class="wall-head">
          <p class="index">${l(s.lore.wall.kicker)}</p>
          <p class="lede">${l(s.lore.wall.note)}</p>
        </div>
        <div class="wall">${s.lore.wall.shots.map(v).join(``)}</div>
      </section>
    </main>
    <footer class="footer" id="footer">
      <p class="index">${l(s.footer.index)}</p>
      <p class="signoff">${l(s.footer.signoff)} <em>${l(s.footer.signoffEm)}</em></p>
      <p class="footer-line">${l(s.footer.line)}</p>
      <p class="giant" aria-hidden="true">${l(s.name)}</p>
      <p class="bangla footer-bangla" lang="bn">${l(s.footer.bangla)}</p>
      <div class="footer-bottom">
        <nav class="socials" aria-label="Social links">${t}</nav>
        <p class="fine">© <span data-year></span> Uraa · ${l(s.footer.note)}</p>
      </div>
    </footer>
    <div class="cursor" aria-hidden="true"></div>
    <div class="cursor-dot" aria-hidden="true"></div>`}function x(){let e=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,t=document.querySelector(`[data-year]`);t&&(t.textContent=String(new Date().getFullYear()));let n=document.querySelector(`[data-clock]`);if(n){let e=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Dhaka`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1}),t=()=>{n.textContent=`DAC ${e.format(new Date)}`};t(),window.setInterval(t,1e3)}document.title=`${s.name} — ${s.tagline}`;let r=document.querySelector(`meta[name="description"]`);r&&r.setAttribute(`content`,s.description);let i=[...document.querySelectorAll(`.reveal`)].filter(e=>!e.classList.contains(`poster`)),a=e=>e.forEach(e=>e.classList.add(`in`));if(`IntersectionObserver`in window){let e=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&(n.target.classList.add(`in`),e.unobserve(n.target))},{threshold:.12,rootMargin:`0px 0px -4% 0px`});i.forEach(t=>e.observe(t));let t=document.querySelector(`.reel`);if(t){let e=new IntersectionObserver(n=>{n.some(e=>e.isIntersecting)&&(a([...t.querySelectorAll(`.poster`)]),e.disconnect())},{threshold:.15});e.observe(t)}}else a([...document.querySelectorAll(`.reveal`)]);let o=document.querySelector(`.progress`),c=document.querySelector(`.nav`),l=0,u=()=>{l||=window.requestAnimationFrame(()=>{l=0;let e=document.documentElement.scrollHeight-window.innerHeight,t=e>0?window.scrollY/e:0;o&&(o.style.transform=`scaleX(${t})`),c?.classList.toggle(`scrolled`,window.scrollY>8)})};u(),window.addEventListener(`scroll`,u,{passive:!0});let d=document.querySelector(`.reel`);if(d&&e){let e=!1,t=0,n=0;d.addEventListener(`pointerdown`,r=>{r.pointerType!==`touch`&&(e=!0,t=r.clientX,n=d.scrollLeft,d.classList.add(`dragging`))}),window.addEventListener(`pointermove`,r=>{e&&(d.scrollLeft=n-(r.clientX-t))}),window.addEventListener(`pointerup`,()=>{e=!1,d.classList.remove(`dragging`)})}if(S(),!e)return;document.documentElement.classList.add(`has-cursor`);let f=document.querySelector(`.cursor`),p=document.querySelector(`.cursor-dot`);window.addEventListener(`pointermove`,e=>{let t=`translate3d(${e.clientX}px, ${e.clientY}px, 0)`;f&&(f.style.transform=t),p&&(p.style.transform=t);let n=e.target instanceof Element&&e.target.closest(`a, button, .card, .poster, .polaroid, .wordmark`);f?.classList.toggle(`hot`,!!n);let r=(e.clientX/window.innerWidth-.5).toFixed(4),i=(e.clientY/window.innerHeight-.5).toFixed(4);document.documentElement.style.setProperty(`--px`,r),document.documentElement.style.setProperty(`--py`,i)}),document.querySelectorAll(`.card`).forEach(e=>{e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width-.5,i=(t.clientY-n.top)/n.height-.5;e.style.transform=`translateY(-8px) rotateX(${(-i*4).toFixed(2)}deg) rotateY(${(r*5).toFixed(2)}deg)`}),e.addEventListener(`pointerleave`,()=>{e.style.transform=``})})}function S(){let e=String(s.egg?.secret||`uraa`).toLowerCase(),t=``,n=!1,r=()=>{if(n)return;n=!0;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=document.createElement(`div`);t.className=`egg-layer`,e||(s.egg?.bits||[]).forEach((e,n)=>{let r=document.createElement(`span`);r.className=`egg-bit`,r.setAttribute(`aria-hidden`,`true`),r.textContent=e,r.style.left=`${6+n*19%86}%`,r.style.animationDelay=`${n%7*.07}s`,r.style.fontSize=`${1.05+n%3*.4}rem`,n%2&&(r.style.color=`#ff2f78`),t.appendChild(r)});let r=document.createElement(`p`);r.className=`egg-toast`,r.setAttribute(`role`,`status`),r.textContent=s.egg?.toast||`ashtesi bro.`,t.appendChild(r),document.body.appendChild(t),window.setTimeout(()=>{t.remove(),n=!1},e?1400:2300)};document.querySelector(`.brand`)?.addEventListener(`click`,r),document.querySelector(`.wordmark`)?.addEventListener(`click`,r),window.addEventListener(`keydown`,n=>{n.metaKey||n.ctrlKey||n.altKey||n.key.length!==1||(t=(t+n.key.toLowerCase()).slice(-e.length),t===e&&r())})}c&&(c.innerHTML=b(),x());