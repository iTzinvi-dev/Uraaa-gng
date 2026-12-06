/**
 * URAA — all editable copy lives in this file.
 * Change names, roles, bios, story, or links here. Nothing else needs a code edit.
 *
 * Crew fields:
 *   name      Nickname, shown exactly as written (case is preserved).
 *   role      Short title on the card.
 *   bio       One line under the role.
 *   initials  Letters drawn in the avatar art.
 *   accent    6-digit hex used for that card's highlight.
 *   motif     Avatar art. One of: signal, plan, burst, orbit, archive, moon.
 *   layout    "lead" (wide founder card), "side" (wide card), or "cell".
 *   founder   Set true to show the Founder mark.
 *
 * Social links are the live buttons in the footer. Only add a link that goes somewhere real.
 */

export const crew = [
  {
    name: "invi",
    role: "The Signal",
    bio: "Founded Uraa, named it like a shout, and still picks up when the crew calls.",
    initials: "IV",
    accent: "#FF2F78",
    motif: "signal",
    layout: "lead",
    founder: true,
  },
  {
    name: "FHT",
    role: "Night Architect",
    bio: "Sketches the plan, then lets everyone believe the night invented itself.",
    initials: "FHT",
    accent: "#D8FF3E",
    motif: "plan",
    layout: "side",
  },
  {
    name: "rage",
    role: "Live Wire",
    bio: "Walks in already electric, and pulls the whole crew up to that voltage.",
    initials: "RG",
    accent: "#FF4B2B",
    motif: "burst",
    layout: "cell",
  },
  {
    name: "Ratul",
    role: "Steady Hand",
    bio: "The calm voice that keeps a loud circle from spinning out.",
    initials: "RT",
    accent: "#F3EBDD",
    motif: "orbit",
    layout: "cell",
  },
  {
    name: "amirun",
    role: "Lore Keeper",
    bio: "Quotes a joke from years ago with the exact night still attached.",
    initials: "AM",
    accent: "#FFB020",
    motif: "archive",
    layout: "cell",
  },
  {
    name: "waamu",
    role: "Midnight Shift",
    bio: "If the hangout has a second act, waamu is already holding the door.",
    initials: "W",
    accent: "#8EF0C8",
    motif: "moon",
    layout: "cell",
  },
];

export const site = {
  name: "URAA",
  tagline: "Six names. One frequency.",
  dek: "A young Bangladeshi crew. Chosen family, said out loud.",
  bangla: "আমরা আছি।",
  description:
    "Uraa is a young Bangladeshi crew of six — invi, FHT, rage, Ratul, amirun, and waamu. Same loyalty, one frequency.",
  kicker: ["Dhaka", "Crew of six", "Never on mute"],
  seal: "URAA · FOREVER · SHOW UP · STAY LOUD · ",
  spine: "Crew no. 06 — Dhaka",
  cta: "Meet the six",
  ctaSecondary: "Our story",
  figures: {
    index: "02 — Key Figures",
    title: "The public",
    titleEm: "six.",
    lede: "Nicknames on the record. The rest of the lore stays in the chat, where it belongs.",
  },
  story: {
    index: "03 — Our Story",
    title: "The night we stopped",
    titleEm: "leaving.",
    pull: "Not a brand. A bond with a banner.",
    paragraphs: [
      "Uraa started as a refusal. invi would not let a good circle thin out — the first text, the late call, the decision that a friendship this steady deserved a name. The name stuck. So did everyone who answered it.",
      "Six of them are public about it. FHT makes a night feel designed. rage brings the voltage without making it careless. Ratul is the steady hand when the group chat starts typing in capitals. amirun keeps the lore: the callbacks, the codenames, the Tuesdays that turned into legend. waamu holds the hours after the city decides it is done.",
      "They are young and Bangladeshi, with Dhaka in the timing, the humor, and the way a loose plan becomes a gathering. The rule fits on a sticker. Be there. Stay loud for each other. Don't ghost the chat.",
    ],
  },
  principles: [
    { num: "06", label: "On the record" },
    { num: "01", label: "Founder" },
    { num: "∞", label: "Loyalty" },
    { num: "00", label: "Ghosting" },
  ],
  chant: "Show up. Stay loud. Don't ghost the chat.",
  vibe: {
    index: "04 — The Vibe",
    title: "How it feels",
    titleEm: "in the room.",
    hint: "Swipe the reel",
    posters: [
      {
        art: "rings",
        word: "Frequency",
        line: "Call once. The line is already open.",
      },
      {
        art: "stripes",
        word: "Loyalty",
        line: "Chosen on purpose. Kept on purpose.",
      },
      {
        art: "burst",
        word: "Volume",
        line: "The room gets louder. The care doesn't get smaller.",
      },
      {
        art: "eclipse",
        word: "After Hours",
        line: "The best chapter starts when the plan runs out.",
      },
      {
        art: "bars",
        word: "No Ghosting",
        line: "Seen is not a reply. This crew replies.",
      },
      {
        art: "mesh",
        word: "Dhaka Heat",
        line: "The city is in the timing and the jokes.",
      },
      {
        art: "moon",
        word: "Full Crew",
        line: "Six seats. Showing up is the whole culture.",
      },
      {
        art: "stamp",
        word: "Forever",
        line: "This name does not expire.",
      },
    ],
  },
  lore: {
    index: "05 — Gang Lore",
    title: "Inside the",
    titleEm: "chat.",
    lede: "Running gags from a crew that answers. Nobody is the villain. Everybody is late at least once.",
    hint: "Tap the URAA mark. Or type the name.",
    jokes: [
      {
        tag: "01:47",
        who: "invi",
        line: "The phone rings once. invi is already mid-sentence, like the crew just walked back into a conversation that never hung up.",
      },
      {
        tag: "On my way",
        who: "the sofa",
        line: "“On my way.” Shoes are by the door. The person is still horizontal. Ashtesi, theoretically.",
      },
      {
        tag: "Last game",
        who: "rage",
        line: "rage says last game like a promise. The lobby hears “ar ekta” and understands the sun is on its own.",
      },
      {
        tag: "The plan",
        who: "FHT",
        line: "FHT sends times, a pin, and a backup pin. Six replies say “ashtesi bro.” Six different clocks actually arrive.",
      },
      {
        tag: "The bill",
        who: "Ratul",
        line: "The bill hits the table. Before the awkward reach starts, Ratul has split it so the night stays easy.",
      },
      {
        tag: "The archive",
        who: "amirun",
        line: "amirun quotes a bit from a Tuesday nobody else dated. The chat goes feral, because the lore was filed correctly.",
      },
      {
        tag: "The door",
        who: "waamu",
        line: "Goodbyes start at midnight. waamu is still on the door like the night signed something. The crew stays. Obviously.",
      },
      {
        tag: "The chat",
        who: "all six",
        line: "Three topics, one voice note, and somebody asking who is actually outside. That is not chaos. That is the house style.",
      },
    ],
    wall: {
      kicker: "The wall",
      note: "No camera roll. Just the scenes this crew keeps retelling.",
      shots: [
        {
          scene: "couch",
          tilt: "-2.4deg",
          caption: "On my way",
          detail: "Sent from the sofa. Shoes: a theory. ETA: ashtesi.",
        },
        {
          scene: "signal",
          tilt: "1.8deg",
          caption: "One ring",
          detail: "invi already picked up. The story was in progress.",
        },
        {
          scene: "game",
          tilt: "-1.6deg",
          caption: "Last game",
          detail: "rage, officially. The lobby heard ar ekta.",
        },
        {
          scene: "plan",
          tilt: "2.2deg",
          caption: "Napkin plan",
          detail: "FHT timed it. The crew freestyled the arrival.",
        },
        {
          scene: "bill",
          tilt: "-1.2deg",
          caption: "Split clean",
          detail: "Ratul did the math. amirun will remember the total.",
        },
        {
          scene: "door",
          tilt: "2deg",
          caption: "Still here",
          detail: "waamu has the door. The goodbye can wait.",
        },
      ],
    },
  },
  egg: {
    secret: "uraa",
    toast: "ashtesi bro.",
    bits: [
      "URAA",
      "ashtesi",
      "ar ekta",
      "last game",
      "on my way",
      "invi",
      "FHT",
      "rage",
      "Ratul",
      "amirun",
      "waamu",
    ],
  },
  footer: {
    index: "06 — Sign-off",
    signoff: "Uraa",
    signoffEm: "forever.",
    line: "If the group chat goes quiet, it isn't us.",
    bangla: "চিরকাল।",
    note: "A crew, not a corporation.",
  },
  nav: [
    { label: "Figures", href: "#figures" },
    { label: "Story", href: "#story" },
    { label: "Vibe", href: "#vibe" },
    { label: "Lore", href: "#lore" },
  ],
  socials: [
    {
      label: "Instagram / Insta group",
      href: "https://ig.me/j/Aba0mbhTpqccV5Er/",
    },
  ],
};
