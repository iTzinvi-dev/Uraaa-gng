const MOTIFS = ["signal", "plan", "burst", "orbit", "archive", "moon"];

function safeColor(value) {
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#D8FF3E";
}

function xml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    }[char];
  });
}

function frame(accent) {
  return `<path d="M34 78V60H52M188 60h18v18M206 162v18h-18M52 180H34v-18" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.9"/>`;
}

function shell(member, inner) {
  const accent = safeColor(member.accent);
  const id = xml(member.name).replace(/[^a-z0-9]/gi, "") || "crew";
  return `<svg viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#17171b"/>
        <stop offset="100%" stop-color="#08080a"/>
      </linearGradient>
      <radialGradient id="glow-${id}" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.22"/>
        <stop offset="70%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="240" height="240" fill="url(#bg-${id})"/>
    <rect width="240" height="240" fill="url(#glow-${id})"/>
    ${inner(accent, id)}
    ${frame(accent)}
  </svg>`;
}

const motifs = {
  signal(member) {
    return shell(member, (accent) => `
      <circle cx="120" cy="118" r="78" fill="none" stroke="${accent}" stroke-width="1" opacity="0.28"/>
      <circle cx="120" cy="118" r="50" fill="none" stroke="${accent}" stroke-width="1.25" opacity="0.7"/>
      <circle cx="120" cy="118" r="16" fill="none" stroke="#f4efe6" stroke-width="1.4"/>
      <circle cx="120" cy="118" r="3.5" fill="${accent}"/>
      <path d="M120 36v28M120 172v28M38 118h28M174 118h28" stroke="${accent}" stroke-width="1" opacity="0.55"/>
      <path d="M46 154h18l8-28 10 46 12-62 10 44h62" fill="none" stroke="#f4efe6" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    `);
  },
  plan(member) {
    return shell(member, (accent) => `
      <path d="M32 52h176M32 92h176M32 132h176M32 172h120" stroke="${accent}" stroke-width="0.8" opacity="0.28"/>
      <rect x="48" y="68" width="92" height="70" fill="none" stroke="${accent}" stroke-width="1.6"/>
      <rect x="86" y="98" width="104" height="58" fill="none" stroke="#f4efe6" stroke-width="1.4"/>
      <circle cx="168" cy="78" r="14" fill="none" stroke="${accent}" stroke-width="1.4"/>
      <path d="M48 68v-12M140 68v-12M48 138h-12M86 156h-12" stroke="${accent}" stroke-width="1" opacity="0.7"/>
      <rect x="168" y="122" width="16" height="16" fill="${accent}"/>
    `);
  },
  burst(member) {
    return shell(member, (accent) => {
      const rays = Array.from({ length: 14 }, (_, index) => {
        const angle = (index / 14) * Math.PI * 2 - Math.PI / 2;
        const long = index % 2 === 0 ? 96 : 62;
        const x2 = (120 + Math.cos(angle) * long).toFixed(1);
        const y2 = (118 + Math.sin(angle) * long).toFixed(1);
        const opacity = index % 2 === 0 ? 0.95 : 0.35;
        return `<line x1="120" y1="118" x2="${x2}" y2="${y2}" stroke="${accent}" stroke-width="1.35" opacity="${opacity}"/>`;
      }).join("");
      return `
        ${rays}
        <polygon points="120,62 156,146 84,146" fill="${accent}"/>
        <polygon points="120,86 140,132 100,132" fill="#08080a"/>
      `;
    });
  },
  orbit(member) {
    return shell(member, (accent) => `
      <circle cx="96" cy="112" r="58" fill="none" stroke="#f4efe6" stroke-width="1.5" opacity="0.85"/>
      <circle cx="148" cy="124" r="48" fill="none" stroke="${accent}" stroke-width="1.6"/>
      <circle cx="122" cy="118" r="6" fill="${accent}"/>
      <path d="M36 168H204" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 168H204" stroke="#08080a" stroke-width="1.2"/>
    `);
  },
  archive(member) {
    return shell(member, (accent) => {
      const cells = [];
      const filled = new Set([0, 3, 6, 9, 11, 14, 16, 19]);
      for (let row = 0; row < 4; row += 1) {
        for (let col = 0; col < 5; col += 1) {
          const index = row * 5 + col;
          const x = 40 + col * 34;
          const y = 48 + row * 34;
          const on = filled.has(index);
          cells.push(
            `<rect x="${x}" y="${y}" width="24" height="24" rx="2" fill="${on ? accent : "none"}" stroke="${on ? accent : "#f4efe6"}" stroke-width="1" opacity="${on ? 0.95 : 0.45}"/>`,
          );
        }
      }
      return cells.join("");
    });
  },
  moon(member) {
    return shell(member, (accent, id) => `
      <mask id="moon-${id}">
        <rect width="240" height="240" fill="white"/>
        <circle cx="148" cy="96" r="52" fill="black"/>
      </mask>
      <circle cx="108" cy="118" r="64" fill="#f4efe6" mask="url(#moon-${id})"/>
      <circle cx="108" cy="118" r="78" fill="none" stroke="${accent}" stroke-width="1" opacity="0.7"/>
      <circle cx="184" cy="58" r="2.4" fill="${accent}"/>
      <circle cx="202" cy="86" r="1.6" fill="#f4efe6"/>
      <circle cx="176" cy="40" r="1.3" fill="${accent}"/>
      <circle cx="196" cy="132" r="1.8" fill="${accent}"/>
    `);
  },
};

export function avatarSVG(member) {
  const draw = motifs[member.motif] || motifs.signal;
  return draw(member);
}

export const motifNames = MOTIFS;
