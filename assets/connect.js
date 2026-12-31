/* eden — shared front-end core: demo data, local storage, app shell and helpers.
   Without a database everything stays in this browser. When api/config reports the database is on
   (window.EDEN_CONFIG.server), accounts, likes, coins, red packets and reviews are saved on the server. */
(() => {
  "use strict";
  const C = (window.C = {});

  // ---------- Storage ----------
  const KEY = "cx-";
  const ls = (C.ls = {
    get(k, d) { try { const v = localStorage.getItem(KEY + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(KEY + k); } catch {} }
  });

  const list = k => { const v = ls.get(k, []); return Array.isArray(v) ? v : []; };
  C.server = !!(window.EDEN_CONFIG && window.EDEN_CONFIG.server);

  // ---------- DOM helpers ----------
  const $ = (C.$ = (s, r = document) => r.querySelector(s));
  const $$ = (C.$$ = (s, r = document) => [...r.querySelectorAll(s)]);
  const esc = (C.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
  C.param = k => new URLSearchParams(location.search).get(k);
  C.safeNext = (fallback = "index.html") => {
    const n = C.param("next");
    return n && /^[a-z]+\.html(\?[\w=&%.-]*)?$/i.test(n) ? n : fallback;
  };

  // ---------- Icons ----------
  const P = {
    heart: '<path d="M12 20.5s-7.5-4.6-9.6-9.3A5.4 5.4 0 0 1 12 5.9a5.4 5.4 0 0 1 9.6 5.3C19.5 15.9 12 20.5 12 20.5z"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-5.1A8.5 8.5 0 1 1 21 11.5z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    moon: '<path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.5 6.5 0 0 0 10 10z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    next: '<path d="M9 18l6-6-6-6"/>',
    send: '<path d="M21 3 10 14"/><path d="M21 3 14.5 21l-4.5-7-7-4.5z"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    ruler: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    glass: '<path d="M7 3h10l-1 7a4 4 0 0 1-8 0z"/><path d="M12 14v7M8 21h8"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11"/>',
    live: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.48M7.76 16.24a6 6 0 0 1 0-8.48M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>',
    coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    micOff: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M3 3l18 18"/>',
    cam: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    camOff: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3M3 3l18 18"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    flame: '<path d="M12 22c4.2 0 7-2.8 7-6.8 0-3.3-2-5.8-3.7-7.6-.5 2-1.7 3.3-3 3.7.5-3.5-1-6.8-3.9-8.6.4 3.2-1.6 5.4-3.2 7.4C4.1 12.3 5 14.1 5 15.2 5 19.2 7.8 22 12 22z"/>',
    rewind: '<path d="M3 12a9 9 0 1 0 2.7-6.4L3 8"/><path d="M3 3v5h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    share: '<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
  };
  const ic = (C.ic = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`);
  C.vb = (s = 16) => `<span class="vb" title="Photo verified" style="width:${s}px;height:${s}px">${ic("check", Math.round(s * .62))}</span>`;
  C.mark = (s = 30) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="16" r="8.4" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="16" r="8.4" fill="none" stroke="var(--accent)" stroke-width="2.6"/></svg>`;
  C.logo = () => `<a href="index.html" class="logo" aria-label="eden home">${C.mark()}<span>eden</span></a>`;

  // ---------- Demo data (seeded, so every page sees the same people) ----------
  let seed = 41;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const pickN = (a, n) => { const c = [...a], o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(rnd() * c.length), 1)[0]); return o; };

  C.CITIES = ["London", "Manchester", "Birmingham", "New York", "Los Angeles", "Toronto", "Sydney", "Lagos"];
  C.INTERESTS = ["Travel", "Live music", "Cooking", "Gym", "Hiking", "Art galleries", "Films", "Coffee", "Gaming", "Photography", "Dancing", "Books", "Football", "Wine bars", "Yoga", "Fashion", "Comedy", "Festivals", "Road trips", "Brunch", "Running", "Podcasts"];
  C.LOOKS = ["Dating", "Long-term", "Something casual", "New friends"];
  // AI-generated photos of fictional adults (no real people) in assets/people, each hand-checked.
  // Ages follow how old each person looks. Order is fixed: a person's id is their position here.
  // Rejected on review (never shipped): p05 p11 p14 p22 p27 p30 p32 p33 p38 p42 p44 p45 p47. p02 is the demo account.
  // [file, gender, age, name]
  const PEOPLE = [
    ["p01", "w", 28, "Amara"], ["p08", "m", 29, "Tunde"], ["p03", "w", 27, "Akosua"], ["p04", "m", 27, "Otieno"],
    ["p05", "w", 26, "Thandiwe"], ["p06", "m", 36, "Dawit"], ["p07", "w", 30, "Awa"], ["p09", "w", 29, "Nakato"],
    ["p10", "m", 33, "Serge"], ["p11", "w", 27, "Chioma"], ["p12", "m", 38, "Kwame"], ["p13", "w", 31, "Wanjiru"],
    ["p14", "m", 25, "Sipho"], ["p15", "w", 27, "Selam"], ["p16", "m", 30, "Emeka"], ["p17", "w", 29, "Jade"],
    ["p18", "m", 29, "Baraka"], ["p19", "w", 26, "Efua"], ["p20", "m", 39, "Kamau"], ["p21", "w", 28, "Funke"],
    ["p22", "m", 28, "Moussa"], ["p23", "w", 30, "Lina"], ["p24", "m", 38, "Femi"], ["p25", "w", 30, "Aisha"],
    ["p26", "m", 26, "Kofi"], ["p27", "w", 27, "Manuela"], ["p28", "m", 37, "Abel"], ["p29", "w", 28, "Akinyi"],
    ["p30", "m", 26, "Seun"], ["p31", "w", 33, "Grace"], ["p32", "m", 29, "Thabo"], ["p33", "w", 25, "Zainab"],
    ["p34", "m", 42, "Yaw"], ["p35", "w", 30, "Priya"], ["p36", "m", 33, "Omar"], ["p37", "w", 28, "Mei"],
    ["p38", "m", 31, "Ken"], ["p39", "w", 31, "Julia"], ["p40", "m", 35, "Mateo"], ["p41", "w", 32, "Yasmin"],
    ["p42", "m", 29, "Min-jun"], ["p43", "w", 30, "Lucy"], ["p44", "m", 38, "Luca"], ["p45", "w", 27, "Bea"],
    ["p46", "m", 36, "Emre"], ["p47", "w", 29, "Niamh"], ["p48", "m", 30, "Pablo"]
  ];
  // assets/photos.js lists the photos that exist and passed review; only those people are shown.
  const AVAIL = window.CX_PHOTOS || { people: [], scenes: [] };
  const HAVE = new Set(AVAIL.people);
  C.SCENES = AVAIL.scenes;
  const SCENE_FOR = {
    Travel: "travel", "Live music": "music", Cooking: "cooking", Gym: "running", Hiking: "hiking", "Art galleries": "gallery",
    Films: "golden", Coffee: "coffee", Gaming: "golden", Photography: "travel", Dancing: "festival", Books: "books",
    Football: "running", "Wine bars": "wine", Yoga: "running", Fashion: "gallery", Comedy: "wine", Festivals: "festival",
    "Road trips": "travel", Brunch: "brunch", Running: "running", Podcasts: "books"
  };
  const JOBS = ["Architect", "Product designer", "Nurse", "Software engineer", "Teacher", "Chef", "Marketing lead", "Photographer", "Lawyer", "Physiotherapist", "Musician", "Founder", "Data analyst", "Pilot", "Doctor", "Copywriter", "Interior designer", "Paramedic"];
  const LANGS = ["French", "Spanish", "Yoruba", "Hindi", "Portuguese", "Italian", "Arabic", "Igbo", "German", "Mandarin"];
  const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  const PROMPTS = [
    ["My perfect Sunday", ["Long brunch, a wander round a market, then a film I've seen ten times.", "Farmers' market, cooking something ambitious, failing gracefully.", "Coffee, a run I'll complain about, then a very deserved nap."]],
    ["I'm looking for", ["Someone curious about everything and kind to everyone.", "A partner in crime for last-minute weekend trips.", "Conversation that makes the night go too fast."]],
    ["My most irrational fear", ["Escalators that are just a little too fast.", "Leaving the house without headphones.", "Geese. Just geese."]],
    ["We'll get along if", ["You'll split dessert with me but secretly want your own.", "You have strong opinions about the best pizza in town.", "You can laugh at yourself before anyone else does."]],
    ["A green flag I look for", ["You're nice to waiters. Non-negotiable.", "You text back like a normal person.", "You light up explaining your niche hobby."]],
    ["Typical Friday night", ["A gig, a late dinner and somehow it's 2am.", "Takeaway, a board game and far too much competitiveness.", "Drinks with friends that turn into dancing."]],
    ["The way to win me over", ["Recommend a song I end up playing on repeat.", "Plan a date with one small surprise in it.", "Make me laugh in the first five minutes."]]
  ];

  // Every person keeps the same id and details however many photos are available.
  const everyone = PEOPLE.map(([file, g, apparent, name], id) => {
    const ints = pickN(C.INTERESTS, 3 + Math.floor(rnd() * 3));
    const scenes = [...new Set([...ints.map(i => SCENE_FOR[i]), ...pickN(Object.values(SCENE_FOR), 40)])].filter(x => C.SCENES.includes(x));
    return {
      id, g, name, file,
      face: `assets/people/${file}.jpg`,
      avatar: `assets/people/${file}-av.jpg`,
      age: Math.max(25, apparent - 1 + Math.floor(rnd() * 3)),
      scenes,
      online: rnd() > .62,
      activeMins: 2 + Math.floor(rnd() * rnd() * 4000),
      verified: rnd() > .28,
      joinedDays: Math.floor(rnd() * rnd() * 600),
      photos: Math.min(3 + Math.floor(rnd() * 3), 1 + scenes.length),
      look: pick(C.LOOKS),
      ints,
      job: pick(JOBS),
      height: (g === "w" ? 156 : 168) + Math.floor(rnd() * 24),
      langs: ["English", ...pickN(LANGS, Math.floor(rnd() * 2))],
      drinks: pick(["Socially", "Rarely", "Never", "Socially"]),
      exercise: pick(["Often", "Sometimes", "Daily", "Sometimes"]),
      sign: pick(SIGNS),
      prompts: pickN(PROMPTS, 3).map(([q, a]) => ({ q, a: pick(a) })),
      likesYou: rnd() > .8,
      distSeed: rnd()
    };
  });
  const order = pickN(everyone, everyone.length);
  C.members = order.filter(m => HAVE.has(m.file));
  const byId = new Map(C.members.map(m => [m.id, m]));
  C.member = id => (id === null || id === undefined || id === "" ? undefined : byId.get(+id));
  // Demo matches: Amara, Dawit, Nakato, Serge, Wanjiru, Jade (whichever have photos).
  C.DEMO_MATCHES = [0, 5, 7, 8, 11, 15].filter(i => byId.has(i));
  C.DEMO_MATCHES.forEach(i => (byId.get(i).likesYou = true));

  // Photo 0 is the member's main photo; the rest are scene photos matched to their interests.
  // Real members (server mode) carry their own uploaded photos in photoUrls.
  C.photo = (m, n = 0) => m.photoUrls ? m.photoUrls[n % m.photoUrls.length] || "" : n === 0 || !m.scenes?.length ? m.face : `assets/moments/${m.scenes[(n - 1) % m.scenes.length]}.jpg`;
  C.avatar = m => m.avatar || m.face || "";

  // ---------- Live streams (demo) ----------
  C.LIVE_CATS = ["Just chatting", "Music", "Cooking", "Fitness", "Gaming", "Art", "Q&A"];
  const LIVE_TITLES = {
    "Just chatting": ["Late night chat ☕ come say hi", "Coffee & catch-up before work", "Speed-friending: introduce yourself!", "First date stories, the good & the bad"],
    "Music": ["Acoustic covers 🎸 requests open", "Vinyl night: 90s R&B", "Making a beat from scratch", "Piano by the window"],
    "Cooking": ["Sunday pasta from scratch 🍝", "Cooking jollof for the first time, help", "Midnight snack challenge"],
    "Fitness": ["Morning stretch & cooldown", "20-min home workout, join in", "Run club recap + Q&A"],
    "Gaming": ["Ranked grind, come chill", "Cosy farming game & chat", "Retro games night"],
    "Art": ["Painting the skyline live 🎨", "Sketching your pets, send pics", "Pottery wheel attempts"],
    "Q&A": ["Ask me anything: moving to a new city", "Rating your dating app openers", "Career chat: breaking into design"]
  };
  C.streams = C.members.filter(m => m.verified).filter((_, i) => i % 3 === 1).slice(0, 16).map(m => {
    const cat = pick(C.LIVE_CATS);
    m.online = true;
    return {
      id: m.id, m, cat,
      title: pick(LIVE_TITLES[cat]),
      viewers: 30 + Math.floor(rnd() * rnd() * 3200),
      startedMins: 4 + Math.floor(rnd() * 150),
      followers: 300 + Math.floor(rnd() * rnd() * 40000)
    };
  });
  C.stream = id => C.streams.find(s => String(s.id) === String(id));
  C.GIFTS = [
    { id: "rose", name: "Rose", emoji: "🌹", cost: 1 },
    { id: "heart", name: "Heart", emoji: "💖", cost: 5 },
    { id: "coffee", name: "Coffee", emoji: "☕", cost: 10 },
    { id: "fire", name: "Fire", emoji: "🔥", cost: 25 },
    { id: "star", name: "Star", emoji: "🌠", cost: 50 },
    { id: "diamond", name: "Diamond", emoji: "💎", cost: 100 },
    { id: "rocket", name: "Rocket", emoji: "🚀", cost: 250 },
    { id: "crown", name: "Crown", emoji: "👑", cost: 500 }
  ];
  C.gift = id => C.GIFTS.find(g => g.id === id);

  // ---------- Live price list (things viewers can request from a host, paid in coins; virtual only) ----------
  C.MENU_ITEMS = [
    { id: "shout", emoji: "📣", name: "Shoutout", desc: "The host says hi to you by name", price: 30 },
    { id: "question", emoji: "❓", name: "Ask a question", desc: "Your question jumps to the top of the queue", price: 50 },
    { id: "song", emoji: "🎵", name: "Song request", desc: "Pick the next song on the stream", price: 80 },
    { id: "topic", emoji: "🎯", name: "Pick the next topic", desc: "Choose what the stream talks about next", price: 120 },
    { id: "pin", emoji: "📌", name: "Name on screen", desc: "Your name is pinned on the stream for 5 minutes", price: 150 }
  ];
  C.menuItem = id => C.MENU_ITEMS.find(x => x.id === id);
  // Each demo host offers a few items at their own prices.
  C.hostMenu = streamId => {
    const r = seeded("menu" + streamId);
    return C.MENU_ITEMS.filter((_, k) => k === 0 || r() > .35).map(x => ({ ...x, price: Math.max(10, Math.round(x.price * (.8 + r() * .7) / 5) * 5) }));
  };
  // Your own price list for when you go live.
  C.myMenu = () => {
    const saved = ls.get("my-menu", null);
    return C.MENU_ITEMS.map(x => ({ ...x, on: saved?.[x.id]?.on ?? true, price: saved?.[x.id]?.price ?? x.price }));
  };
  C.saveMyMenu = items => ls.set("my-menu", Object.fromEntries(items.map(x => [x.id, { on: !!x.on, price: Math.max(5, Math.min(5000, Math.round(+x.price) || x.price)) }])));

  // ---------- Ratings & reviews ----------
  const ratings = () => { const v = ls.get("ratings", {}); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; };
  C.myRating = target => ratings()[target] || null;
  C.rate = (target, stars, text = "") => {
    const r = ratings();
    r[target] = { stars: Math.max(1, Math.min(5, Math.round(stars))), text: String(text).slice(0, 500), ts: Date.now() };
    ls.set("ratings", r);
    return r[target];
  };
  // Stream ratings: demo hosts start with a seeded score; your rating is added on top.
  C.streamRating = id => {
    const r = seeded("rate" + id), count = 20 + Math.floor(r() * 400), avg = 4.1 + r() * .85, mine = C.myRating(`stream:${id}`);
    const total = avg * count + (mine ? mine.stars : 0), n = count + (mine ? 1 : 0);
    return { avg: Math.round(total / n * 10) / 10, count: n };
  };
  // Sample app reviews, written as fictional demo members and labelled as such on the page.
  C.SAMPLE_REVIEWS = [
    [0, 5, "The group chats are such a good idea. I matched with someone and we said hi in Foodies first, no awkward DMs."],
    [5, 5, "Love that I can see who already likes me without paying. Swipe feed feels like TikTok, very smooth."],
    [7, 4, "Verification took 30 seconds and the blue tick definitely helps. Would love more groups."],
    [11, 5, "Red packets in the group chats are chaotic in the best way 😂"],
    [13, 4, "Clean design, no pushy upsells. Live streams are fun on a Sunday."],
    [15, 5, "Felt safe from the start. The admin team replied to my report in minutes."],
    [18, 3, "Good app, but I wish there were more people nearby in my area yet."],
    [21, 5, "The Likes you tab is free?! Already better than the big apps."]
  ];
  C.appReviews = () => {
    const sample = C.SAMPLE_REVIEWS.filter(([id]) => C.member(id)).map(([id, stars, text], k) => ({ who: id, stars, text, ts: Date.now() - (k + 1) * 3.7 * DAY, sample: true }));
    const mine = C.myRating("app");
    return mine ? [{ who: "me", ...mine }, ...sample] : sample;
  };
  C.appRating = () => {
    const all = C.appReviews(), n = all.length;
    return { avg: n ? Math.round(all.reduce((a, x) => a + x.stars, 0) / n * 10) / 10 : 0, count: n, dist: [5, 4, 3, 2, 1].map(s => all.filter(x => x.stars === s).length) };
  };
  C.stars = (n, size = 14) => `<span class="stars" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= Math.round(n) ? "on" : ""}" style="font-size:${size}px">★</i>`).join("")}</span>`;
  C.VIEWERS = ["maya.k", "leo_92", "sunnydays", "tunde.o", "itsjules", "ruby.r", "marcus_b", "nina.wav", "kai_coffee", "priya_s", "ethan.j", "zara.x", "sam.rivers", "noah_p", "isla.moon", "chidi_c", "freya.lou", "omar.k"];
  C.CHAT_LINES = ["hiii 👋", "this is such a vibe", "where are you streaming from?", "just joined, what did I miss?", "haha 😂", "the lighting is so good", "🔥🔥🔥", "first time here, hello!", "how was your day?", "love this", "can you say hi to me pls", "watching from Manchester 👋", "lol same", "this made my night", "what's your favourite spot in town?", "okay I'm staying for this", "💖💖"];
  C.HOST_LINES = ["hiii welcome in everyone!", "thank you for the follows 🥹", "okay okay, next question", "drop where you're watching from 👇", "haha stop 😂", "you guys are the best, honestly"];
  C.hue = name => { let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  C.handleAv = (name, s = 28) => `<span class="av" style="width:${s}px;height:${s}px;background:hsl(${C.hue(name)} 55% 52%);color:#fff;font-size:${Math.round(s * .42)}px">${esc(String(name)[0].toUpperCase())}</span>`;
  C.kfmt = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(n);
  C.duration = secs => { secs = Math.max(0, Math.floor(secs)); const h = Math.floor(secs / 3600), m = Math.floor(secs % 3600 / 60), s = secs % 60; return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`; };
  C.liveFor = mins => mins < 60 ? `${mins}m` : `${Math.floor(mins / 60)}h ${mins % 60}m`;

  // ---------- Coins & follows (demo wallet, stored locally) ----------
  C.coins = () => ls.get("coins", 0);
  C.setCoins = n => { ls.set("coins", n); $$("[data-coins]").forEach(e => (e.textContent = n.toLocaleString())); };
  C.addCoins = n => C.setCoins(C.coins() + n);
  C.spend = n => { const c = C.coins(); if (c < n) return false; C.setCoins(c - n); return true; };
  C.coinIc = (s = 18) => `<span class="coin-ic">${ic("coin", s)}</span>`;
  C.logGift = (to, gift) => { const l = list("giftlog"); l.unshift({ to, gift, ts: Date.now() }); ls.set("giftlog", l.slice(0, 50)); };
  C.giftLog = () => list("giftlog");
  const follows = new Set(list("follows"));
  C.isFollowing = id => follows.has(+id);
  C.toggleFollow = id => { id = +id; follows.has(id) ? follows.delete(id) : follows.add(id); ls.set("follows", [...follows]); return follows.has(id); };

  // ---------- Location ----------
  // Only city + a rough distance is ever shown; never an address or live position.
  C.city = () => { const c = ls.get("city", "London"); return C.CITIES.includes(c) ? c : "London"; };
  C.dist = m => { const k = (m.distSeed * 997 + C.CITIES.indexOf(C.city()) * .137) % 1; return Math.max(1, Math.round(k * k * 60)); };

  // ---------- Time ----------
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
  const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  C.clock = ts => new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  C.dayLabel = ts => sameDay(ts, Date.now()) ? "Today" : sameDay(ts, Date.now() - DAY) ? "Yesterday" : new Date(ts).toLocaleDateString([], { weekday: "long", day: "numeric", month: "short" });
  C.listTime = ts => sameDay(ts, Date.now()) ? C.clock(ts) : sameDay(ts, Date.now() - DAY) ? "Yesterday" : Date.now() - ts < 6 * DAY ? new Date(ts).toLocaleDateString([], { weekday: "short" }) : new Date(ts).toLocaleDateString([], { day: "numeric", month: "short" });
  C.ago = ts => { const d = Date.now() - ts; return d < HOUR ? `${Math.max(1, Math.round(d / MIN))}m ago` : d < DAY ? `${Math.round(d / HOUR)}h ago` : d < 30 * DAY ? `${Math.round(d / DAY)}d ago` : `${Math.round(d / (30 * DAY))}mo ago`; };
  C.active = m => m.online ? "Online now" : `Active ${C.ago(Date.now() - m.activeMins * MIN)}`;
  C.likedYouAt = m => Date.now() - (1 + m.distSeed * 70) * HOUR;

  // ---------- Accounts & session ----------
  // Demo only: accounts live in this browser's storage. Real sign-in must happen on a server.
  C.DEMO_EMAIL = "demo@eden.app";
  C.DEMO_PASSWORD = "demo1234";
  const DEMO_PROFILE = {
    name: "Alex", dob: "1996-04-18", g: "m", show: "", verified: true, demo: true,
    job: "Product designer", height: 175, langs: ["English", "French"], drinks: "Socially", exercise: "Often", sign: "Taurus",
    look: "Dating", ints: ["Travel", "Live music", "Coffee", "Films", "Cooking"],
    prompts: [
      { q: "My perfect Sunday", a: "Flat white, a long walk by the canal, then cooking something that takes all afternoon." },
      { q: "We'll get along if", a: "You'll queue 40 minutes for the best ramen in town and call it worth it." },
      { q: "The way to win me over", a: "Send me a song you think I've never heard. Bonus points if you're right." }
    ],
    photos: ["assets/people/p02.jpg", ...["coffee", "travel", "music", "cooking"].filter(x => C.SCENES.includes(x)).map(x => `assets/moments/${x}.jpg`)],
    avatar: "assets/people/p02-av.jpg",
    v: "4-" + C.SCENES.length
  };
  C.PROMPT_QS = PROMPTS.map(p => p[0]).concat(["Two truths and a lie", "I'm weirdly good at", "Best travel story"]);
  C.SIGNS = SIGNS;

  const accounts = () => { const a = ls.get("accounts", {}); return a && typeof a === "object" && !Array.isArray(a) ? a : {}; };
  const saveAccounts = a => ls.set("accounts", a);
  C.findAccount = email => accounts()[String(email).trim().toLowerCase()] || null;

  C.session = () => {
    const ses = ls.get("session", null);
    const acc = ses?.email && accounts()[ses.email];
    return acc ? { ...acc.profile, email: ses.email } : null;
  };
  // Creates (or replaces) a local account and signs in to it.
  C.createAccount = (email, passHash, profile) => {
    email = email.trim().toLowerCase();
    const a = accounts();
    a[email] = { pass: passHash, profile };
    if (!saveAccounts(a)) return false;
    return ls.set("session", { email });
  };
  C.signIn = email => ls.set("session", { email: email.trim().toLowerCase() });
  C.updateMe = patch => {
    const ses = ls.get("session", null), a = accounts();
    if (!ses?.email || !a[ses.email]) return false;
    a[ses.email].profile = { ...a[ses.email].profile, ...patch };
    return saveAccounts(a);
  };
  C.demoLogin = () => {
    const a = accounts();
    if (!a[C.DEMO_EMAIL] || a[C.DEMO_EMAIL].profile?.v !== DEMO_PROFILE.v) { a[C.DEMO_EMAIL] = { demo: true, profile: JSON.parse(JSON.stringify(DEMO_PROFILE)) }; saveAccounts(a); }
    C.signIn(C.DEMO_EMAIL);
    if (ls.get("coins", null) === null) ls.set("coins", 250);
  };
  C.resetDemoProfile = () => { const a = accounts(); if (a[C.DEMO_EMAIL]) { a[C.DEMO_EMAIL].profile = JSON.parse(JSON.stringify(DEMO_PROFILE)); saveAccounts(a); } };
  C.logout = () => { ls.del("session"); C.flash("You've been logged out"); location.href = "index.html"; };
  C.myInts = () => new Set((C.session() || {}).ints || []);
  C.avatarOf = s => (s && (s.avatar || s.photos?.[0])) || "";
  C.ageOf = dob => {
    const d = new Date(dob + "T00:00"), t = new Date();
    if (isNaN(d)) return null;
    let a = t.getFullYear() - d.getFullYear();
    if (t < new Date(t.getFullYear(), d.getMonth(), d.getDate())) a--;
    return a;
  };
  C.hash = async s => {
    try {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("connect:" + s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
    } catch {
      let h = 5381; for (const c of "connect:" + s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return "djb2:" + h;
    }
  };
  // Resizes an image (data URL) so profiles fit in local storage.
  C.shrink = (src, max = 720) => new Promise(res => {
    if (!src) return res(null);
    if (!src.startsWith("data:")) return res(src);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL("image/jpeg", .8));
    };
    img.onerror = () => res(null);
    img.src = src;
  });
  // Your own profile, shaped like a member so the profile page can render it.
  C.meAsMember = () => {
    const s = C.session();
    if (!s) return null;
    return {
      id: "me", isMe: true, name: s.name, age: C.ageOf(s.dob) ?? "", verified: !!s.verified, online: true,
      photoUrls: s.photos || (s.avatar ? [s.avatar] : []), job: s.job || "", height: s.height || "", langs: s.langs || [],
      drinks: s.drinks || "", exercise: s.exercise || "", sign: s.sign || "", prompts: s.prompts || [],
      look: s.look || "", ints: s.ints || []
    };
  };

  // ---------- Likes, matches, blocks ----------
  const liked = new Set(list("liked"));
  const blocked = new Set(list("blocked"));
  C.isBlocked = id => blocked.has(+id);
  C.block = id => { blocked.add(+id); ls.set("blocked", [...blocked]); };
  C.unblockAll = () => { blocked.clear(); ls.set("blocked", []); };
  C.blockedCount = () => blocked.size;
  // Swiping: passes, Super likes, and matches won by a Super like.
  const passed = new Set(list("passed"));
  const supered = new Set(list("supered"));
  const superMatched = new Set(list("supermatched"));
  C.isMatch = id => C.DEMO_MATCHES.includes(+id) || (liked.has(+id) && (!!C.member(id)?.likesYou || superMatched.has(+id)));
  C.isLiked = id => liked.has(+id) || C.DEMO_MATCHES.includes(+id);
  C.isPassed = id => passed.has(+id);
  C.isSuper = id => supered.has(+id);
  C.pass = id => { passed.add(+id); ls.set("passed", [...passed]); };
  C.unpass = id => { passed.delete(+id); ls.set("passed", [...passed]); };
  C.resetPasses = () => { passed.clear(); ls.set("passed", []); };
  // Like someone (never toggles off). A Super like gets noticed: 35% chance they like you back if they hadn't already.
  C.like = (id, { superLike = false } = {}) => {
    id = +id;
    const m = C.member(id);
    if (!m) return { match: false };
    liked.add(id); ls.set("liked", [...liked]);
    if (superLike) {
      supered.add(id); ls.set("supered", [...supered]);
      if (!m.real && !m.likesYou && Math.random() < .35) { superMatched.add(id); ls.set("supermatched", [...superMatched]); }
    }
    paintBadges();
    return { match: C.isMatch(id) };
  };
  C.unlike = id => {
    id = +id;
    [liked, supered, superMatched].forEach(set => set.delete(id));
    ls.set("liked", [...liked]); ls.set("supered", [...supered]); ls.set("supermatched", [...superMatched]);
    paintBadges();
  };
  // 3 free Super likes a day; after that they cost coins.
  C.SUPER_COST = 25;
  C.superLeft = () => { const q = ls.get("sl-day", {}) || {}; return q.d === new Date().toDateString() ? Math.max(0, 3 - q.n) : 3; };
  C.useFreeSuper = () => { const d = new Date().toDateString(), q = ls.get("sl-day", {}) || {}; ls.set("sl-day", { d, n: (q.d === d ? q.n : 0) + 1 }); };
  // Demo compatibility score: shared interests, same goal, distance, verification.
  C.matchScore = m => {
    const s = C.session();
    if (!s) return null;
    const mine = C.myInts(), shared = m.ints.filter(i => mine.has(i)), dist = C.dist(m), sameLook = !!s.look && s.look === m.look;
    const score = Math.max(58, Math.min(97, 52 + shared.length * 11 + (sameLook ? 14 : 0) + (dist <= 5 ? 8 : dist <= 15 ? 4 : 0) + (m.verified ? 3 : 0)));
    return { score, shared, dist, sameLook };
  };
  C.matches = () => C.members.filter(m => C.isMatch(m.id) && !C.isBlocked(m.id));
  C.likedList = () => [...liked].map(C.member).filter(m => m && !C.isMatch(m.id) && !C.isBlocked(m.id));
  C.likesYouList = () => C.members.filter(m => m.likesYou && !C.isMatch(m.id) && !C.isBlocked(m.id));
  C.likedCount = () => liked.size;

  C.paintLike = (b, on) => {
    b.classList.toggle(b.classList.contains("btn") ? "is-liked" : "on", on);
    b.setAttribute("aria-pressed", on);
    b.classList.remove("pop"); void b.offsetWidth; if (on) b.classList.add("pop");
  };
  C.toggleLike = id => {
    id = +id;
    const m = C.member(id);
    if (!m) return;
    if (C.DEMO_MATCHES.includes(id)) { C.toast(`You and ${m.name} have already matched`); return; }
    liked.has(id) ? liked.delete(id) : liked.add(id);
    ls.set("liked", [...liked]);
    const res = { id, liked: liked.has(id), match: liked.has(id) && m.likesYou };
    $$(`[data-like="${id}"]`).forEach(b => C.paintLike(b, res.liked));
    C.toast(res.match ? `It's a match with ${m.name}! Say hi in Messages.` : res.liked ? `You liked ${m.name}` : `Removed your like for ${m.name}`);
    document.dispatchEvent(new CustomEvent("cx:like", { detail: res }));
    paintBadges();
  };
  C.heart = m => `<button class="heart${C.isLiked(m.id) ? " on" : ""}" data-like="${m.id}" aria-pressed="${C.isLiked(m.id)}" aria-label="Like ${esc(m.name)}">${ic("heart", 18)}</button>`;

  // ---------- Groups ----------
  // Members only talk to each other in groups. The only private chat is with the admin team.
  C.GROUPS = [
    { id: "social", name: "{city} Social", icon: "🌆", ints: [], desc: "Plans, nights out and new faces around {city}." },
    { id: "music", name: "Live Music Lovers", icon: "🎶", ints: ["Live music", "Festivals", "Dancing"], desc: "Gigs, playlists and who's going where this weekend." },
    { id: "food", name: "Foodies & Brunch Club", icon: "🍲", ints: ["Cooking", "Brunch", "Coffee", "Wine bars"], desc: "Restaurant tips, recipes and Sunday brunch meetups." },
    { id: "outdoors", name: "Weekend Hikers", icon: "🥾", ints: ["Hiking", "Running", "Road trips", "Travel"], desc: "Trails, runs and day trips out of the city." },
    { id: "books", name: "Book & Film Club", icon: "📚", ints: ["Books", "Films", "Podcasts", "Comedy"], desc: "Monthly reads, film nights and recommendations." },
    { id: "fitness", name: "Fitness Crew", icon: "💪", ints: ["Gym", "Yoga", "Running", "Football"], desc: "Workout buddies, run clubs and Sunday football." },
    { id: "culture", name: "Art & Culture", icon: "🎨", ints: ["Art galleries", "Photography", "Fashion"], desc: "Exhibitions, photo walks and markets." },
    { id: "newbies", name: "New in {city}", icon: "👋", ints: [], desc: "Just moved? Start here and meet people who are settling in too." }
  ];
  const GROUP_LINES = {
    social: ["Anyone up for drinks on Friday?", "Count me in 🙋", "There's a rooftop bar that just opened near the station", "First time posting here, hi everyone 👋", "Welcome! What are you into?", "Quiz night on Thursday if anyone fancies it", "Who's around this weekend?"],
    music: ["Who's going to the jazz night on Saturday?", "Just got festival tickets for July 🎶", "Any good open mic nights round here?", "That basement bar does live soul every Sunday", "Drop your current favourite song 👇", "Been playing the new Burna Boy album on repeat", "Afrobeats night next Friday, who's in?"],
    food: ["Best jollof in {city}? Go.", "Brunch this Sunday? Thinking 11am", "Found an amazing Ethiopian place, the injera was perfect", "Cooking club idea: everyone brings one dish", "Coffee recommendations needed ☕", "That new bakery is worth the queue", "The suya spot on the high street is unreal"],
    outdoors: ["Saturday morning hike, meeting 8am at the station", "Weather looks great for the weekend 🌤️", "Anyone done the coastal trail?", "Bring snacks, it's a long one", "Photos from last week's walk were gorgeous", "Beginner-friendly route next time please 🙏"],
    books: ["This month's pick: anything by Chimamanda Ngozi Adichie?", "Just finished it, that ending!!", "Film night at the indie cinema on Wednesday?", "Podcast recommendations?", "No spoilers please 😂", "I'll bring snacks to book club"],
    fitness: ["5k run club Tuesday 7am, all paces welcome", "Who's joining Sunday football?", "Yoga in the park this weekend 🧘", "New PB today 💪", "Gym buddy wanted for evenings", "Stretch, hydrate, repeat"],
    culture: ["Free entry at the gallery this Friday evening", "Film photography walk on Saturday 📷", "Anyone into pottery? Found a beginners' class", "The new exhibition is stunning", "Vintage market this weekend", "Sketch meetup at the café, bring a notebook"],
    newbies: ["Just moved here last month, hi all!", "Welcome! Best tip: get out to the markets at weekends", "Where's good to meet people besides here? 😄", "We're doing a newcomers' meetup next week", "Moved from Accra, still adjusting to the weather 😅", "You'll love it here"]
  };
  C.GROUP_LINES = GROUP_LINES;
  C.CHAT_REACTIONS = ["😂", "same", "love that", "count me in", "+1", "🔥", "yesss", "haha true", "where is it?"];
  C.gname = g => g.name.replace("{city}", C.city());
  C.gdesc = g => g.desc.replace("{city}", C.city());
  C.group = id => C.GROUPS.find(g => g.id === id);
  // Group chat history and activity are simulated with demo members only; real members are never given words they didn't write.
  C.groupMembers = (g, withReal = false) => C.members.filter(m => (withReal || !m.real) && !C.isBlocked(m.id) && (g.ints.length ? m.ints.some(i => g.ints.includes(i)) : g.id === "newbies" ? m.joinedDays < 220 : true));
  C.groupSize = g => 280 + C.groupMembers(g).length * 41 + g.id.length * 57;
  C.groupOnline = g => Math.max(4, Math.round(C.groupSize(g) * .045));
  C.memberGroups = m => C.GROUPS.filter(g => C.groupMembers(g, true).includes(m));
  const joinedList = () => { const v = ls.get("groups", null); return Array.isArray(v) ? v : ["social", "newbies", "music", "food"]; };
  C.joined = () => joinedList().filter(id => C.group(id));
  C.isJoined = id => joinedList().includes(id);
  C.join = id => { const j = joinedList(); if (!j.includes(id)) { j.push(id); ls.set("groups", j); } };
  C.leave = id => ls.set("groups", joinedList().filter(x => x !== id));
  // Best place to say hi to someone: a group you're both in, otherwise one they're in.
  C.groupFor = m => { const theirs = C.memberGroups(m); return (theirs.find(g => C.isJoined(g.id)) || theirs[0] || C.GROUPS[0]).id; };

  // Seeded history per group, from its own random stream so member data never shifts.
  const seeded = str => { let h = 7; for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return () => (h = (h * 16807) % 2147483647) / 2147483647; };
  let gchats = ls.get("gchats", null);
  if (!gchats || typeof gchats !== "object" || Array.isArray(gchats)) gchats = {};
  const saveG = () => ls.set("gchats", gchats);
  const seedGroup = g => {
    const r = seeded(g.id), mem = C.groupMembers(g), lines = GROUP_LINES[g.id];
    if (!mem.length) return [];
    const out = [];
    let t = Date.now() - (6 + r() * 20) * HOUR;
    for (let i = 0; i < 11; i++) {
      t += (8 + r() * 90) * MIN;
      const who = mem[Math.floor(r() * mem.length)];
      const text = i % 3 === 2 ? C.CHAT_REACTIONS[Math.floor(r() * C.CHAT_REACTIONS.length)] : lines[i % lines.length];
      out.push({ from: who.id, text: text.replace("{city}", C.city()), ts: Math.min(t, Date.now() - 2 * MIN) });
    }
    return out;
  };
  const localMsgs = gid => {
    if (!gchats[gid]) {
      const g = C.group(gid);
      gchats[gid] = g ? seedGroup(g) : [];
      saveG();
      // Demo red packets from fictional members only exist without the database (their coins wouldn't be real).
      if (!C.server && g && (gid === "social" || gid === "newbies")) {
        const mem = C.groupMembers(g);
        if (mem.length) C.createPacket({ gid, from: mem[gid === "social" ? 1 % mem.length : 0].id, mode: "lucky", count: 8, total: 160, greeting: gid === "social" ? "Happy Friday everyone! 🎉" : "Welcome to the city, newbies 🧧", ts: Date.now() - 35 * MIN });
      }
    }
    return gchats[gid];
  };
  C.gmsgs = localMsgs;
  C.gpost = (gid, msg) => { localMsgs(gid).push({ ts: Date.now(), ...msg }); saveG(); };
  const gread = () => { const v = ls.get("gread", {}); return v && typeof v === "object" ? v : {}; };
  C.gunread = gid => { const last = gread()[gid] ?? Date.now() - 3 * HOUR; return C.gmsgs(gid).filter(m => m.from !== "me" && m.ts > last).length; };
  C.markGroupRead = gid => { const r = gread(); r[gid] = Date.now(); ls.set("gread", r); paintBadges(); };

  // ---------- Private chat with the admins ----------
  C.ADMIN = { name: "eden Team", sub: "Admins · usually reply within minutes" };
  C.support = () => {
    let t = ls.get("support", null);
    if (!Array.isArray(t)) {
      const n = (C.session() || {}).name || "there";
      t = [
        { from: "admin", text: `Hi ${n}, welcome to eden 👋 This is your private chat with our admin team.`, ts: Date.now() - 26 * HOUR },
        { from: "admin", text: "Personal messages between members are switched off to keep everyone safe. Chat with people in groups, and message us here any time about safety, reports or your account.", ts: Date.now() - 26 * HOUR + 4000 }
      ];
      ls.set("support", t);
    }
    return t;
  };
  C.supportPost = msg => { const t = C.support(); t.push({ ts: Date.now(), ...msg }); ls.set("support", t); };
  C.supportUnread = () => { const last = ls.get("sread", 0); return C.support().filter(m => m.from === "admin" && m.ts > last).length; };
  C.markSupportRead = () => { ls.set("sread", Date.now()); paintBadges(); };
  C.totalUnread = () => C.joined().reduce((n, id) => n + C.gunread(id), 0) + C.supportUnread();
  C.matchedAt = m => Date.now() - (1 + Math.floor(m.distSeed * 9)) * DAY - Math.floor(m.distSeed * 20) * HOUR;

  // ---------- Red packets (红包) ----------
  // Lucky packets split coins at random (every share at least 1); equal packets split evenly.
  // Other members' claims are scheduled when a packet is created and appear as time passes.
  let packets = ls.get("packets", null);
  if (!packets || typeof packets !== "object" || Array.isArray(packets)) packets = {};
  const savePackets = () => ls.set("packets", packets);
  C.PACKET_TTL = DAY;
  C.packet = id => packets[id];
  C.localPacket = id => packets[id];
  const shuffle = (a, r = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  C.splitLucky = (total, count, r = Math.random) => {
    const out = [];
    let left = total;
    for (let i = count; i > 1; i--) {
      const max = Math.max(1, Math.min(left - (i - 1), Math.floor(left / i * 2)));
      const a = Math.min(1 + Math.floor(r() * max), left - (i - 1));
      out.push(a);
      left -= a;
    }
    out.push(left);
    return shuffle(out, r);
  };
  C.createPacket = ({ gid, from, mode, count, total, greeting, ts = Date.now() }) => {
    const id = "rp" + ts.toString(36) + Math.floor(Math.random() * 1e6).toString(36);
    const splits = mode === "equal" ? Array(count).fill(Math.floor(total / count)) : C.splitLucky(total, count);
    const pool = shuffle(C.groupMembers(C.group(gid)).filter(m => m.id !== from));
    // For packets from someone else, one share is always left for you.
    const nOthers = Math.min(pool.length, from === "me" ? count : count - 1);
    let t = ts;
    const claims = pool.slice(0, nOthers).map((m, i) => ({ who: m.id, amt: splits[i], ts: (t += (4 + Math.random() * Math.random() * 200) * 1000) }));
    packets[id] = { id, gid, from, mode, count, total: splits.reduce((a, b) => a + b, 0), greeting, ts, splits, claims, refunded: false };
    savePackets();
    C.gpost(gid, { type: "packet", pid: id, from, ts });
    return packets[id];
  };
  C.packetView = p => {
    const now = Date.now();
    // Server packets only list claims that really happened; demo packets schedule theirs ahead of time.
    const visible = (p.server ? p.claims.slice() : p.claims.filter(c => c.ts <= now)).sort((a, b) => a.ts - b.ts);
    const mine = p.claims.find(c => c.who === "me");
    const expired = now - p.ts > C.PACKET_TTL;
    const left = p.count - visible.length;
    const canOpen = p.from !== "me" && !mine && !expired && p.claims.length < (p.splits ? p.splits.length : p.count);
    const best = left === 0 && p.mode === "lucky" && p.count > 1 ? visible.reduce((b, c) => (!b || c.amt > b.amt ? c : b), null) : null;
    return { visible, mine, expired, left, canOpen, best, claimedAmt: visible.reduce((a, c) => a + c.amt, 0) };
  };
  C.openPacket = pid => {
    const p = packets[pid];
    if (!p) return 0;
    const v = C.packetView(p);
    if (!v.canOpen) return v.mine ? v.mine.amt : 0;
    const amt = p.splits[p.claims.length];
    p.claims.push({ who: "me", amt, ts: Date.now() });
    savePackets();
    C.addCoins(amt);
    return amt;
  };
  // Your expired packets give back whatever nobody claimed.
  C.settlePackets = () => {
    let back = 0;
    for (const p of Object.values(packets)) {
      if (p.from !== "me" || p.refunded || Date.now() - p.ts <= C.PACKET_TTL) continue;
      back += p.total - p.claims.filter(c => c.ts <= p.ts + C.PACKET_TTL).reduce((a, c) => a + c.amt, 0);
      p.refunded = true;
    }
    if (back) { savePackets(); C.addCoins(back); C.toast(`${back} unclaimed coins from your red packets came back to you`); }
  };
  // Names and photos of real members seen in red packets and reviews (they may not be in the people list).
  const known = new Map();
  C.know = (id, name, photo) => { if (id !== "me" && name) known.set(+id, { name, photo: photo || "" }); };
  C.whoName = who => who === "me" ? "You" : who === "admin" ? C.ADMIN.name : (C.member(who)?.name || known.get(+who)?.name || "Someone");
  C.whoAvatar = (who, size = 28) => {
    if (who === "me") {
      const s = C.session(), av = C.avatarOf(s);
      return `<span class="av" style="width:${size}px;height:${size}px;${av ? `background-image:url('${esc(av)}')` : ""}">${av ? "" : esc((s?.name || "?")[0])}</span>`;
    }
    const m = C.member(who), k = known.get(+who), av = m ? C.avatar(m) : k?.photo;
    return av ? `<span class="av" style="width:${size}px;height:${size}px;background-image:url('${esc(av)}')"></span>` : C.handleAv(k?.name || "?", size);
  };

  // ---------- Toast & flash messages ----------
  C.toast = (msg, ms = 2400) => {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(C.toast.t);
    C.toast.t = setTimeout(() => t.classList.remove("show"), ms);
  };
  C.flash = msg => { try { sessionStorage.setItem("cx-flash", msg); } catch {} };

  // ---------- Theme ----------
  const theme = () => document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const paintTheme = () => {
    $$("[data-theme-ic]").forEach(e => (e.innerHTML = ic(theme() === "light" ? "moon" : "sun", 18)));
    $$("[data-theme-label]").forEach(e => (e.textContent = theme() === "light" ? "Dark mode" : "Light mode"));
    // Keep the browser / installed app chrome the same colour as the page.
    const bg = theme() === "light" ? "#f8f7f4" : "#0b0b0d";
    document.documentElement.style.background = bg;
    $('meta[name="theme-color"]')?.setAttribute("content", bg);
  };
  C.paintTheme = paintTheme;
  C.flipTheme = () => { const t = theme() === "light" ? "dark" : "light"; document.documentElement.dataset.theme = t; ls.set("theme", t); paintTheme(); };

  // ---------- Shared markup ----------
  C.card = (m, o = {}) => `
    <article class="card">
      <div class="card-ph">
        <img src="${C.photo(m, 0, 480)}" alt="" loading="lazy" onload="this.classList.add('ok')">
        <div class="card-badges">${m.online ? '<span class="pill-s"><i class="dot"></i>Online</span>' : m.joinedDays < 30 ? '<span class="pill-s new">New</span>' : ""}</div>
        <div class="card-info">
          <h3>${esc(m.name)} <span class="age">${m.age}</span>${m.verified ? C.vb(16) : ""}</h3>
          <p>${ic("pin", 13)} ${C.dist(m)} km away</p>
        </div>
      </div>
      <div class="card-foot"><span>${o.foot ?? esc(m.job)}</span>${o.action ?? C.heart(m)}</div>
      <a class="card-link" href="profile.html?id=${m.id}" aria-label="${esc(m.name)}, ${m.age}"></a>
    </article>`;

  C.footer = () => `
    <footer class="foot">
      <span>© ${new Date().getFullYear()} eden · For adults 18+</span>
      <nav><a href="reviews.html">Reviews</a><a href="#">Safety</a><a href="#">Community rules</a><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Help</a></nav>
    </footer>`;

  C.requireAuth = (el, w) => {
    if (C.session()) return true;
    const here = location.pathname.split("/").pop() + location.search;
    el.innerHTML = `
      <div class="gate-card">
        <div class="gate-ic">${ic(w.icon, 28)}</div>
        <h1 class="h2">${w.title}</h1>
        <p>${w.text}</p>
        <div class="gate-btns">
          <a href="signup.html" class="btn btn-primary btn-lg">Create account</a>
          <a href="login.html?next=${encodeURIComponent(here)}" class="btn btn-ghost btn-lg">Log in</a>
        </div>
        <button class="textbtn" data-demo>Or look around with a demo account →</button>
      </div>`;
    return false;
  };

  C.authArt = (quote, note) => {
    const pool = C.members.filter(m => m.verified);
    const col = k => `<div class="auth-col">${pool.slice(k * 5, k * 5 + 5).map(m => `<div style="background-image:url(${C.photo(m, 0, 360)})"></div>`).join("")}</div>`;
    return `<div class="auth-cols">${col(0)}${col(1)}${col(2)}</div>
      <div class="auth-quote"><p>${quote}</p><small><span class="faces">${pool.slice(20, 24).map(m => `<span class="av" style="background-image:url(${C.avatar(m)})"></span>`).join("")}</span>${note}</small></div>`;
  };

  // ---------- Server mode (database switched on) ----------
  // The pages keep calling the same C.* functions. Here those functions read a cached copy of your
  // account and save changes to the server, so pages still render instantly.
  const USER_BASE = (C.USER_BASE = 1e6);   // a real member's id in the app is USER_BASE + their user id
  C.isReal = id => +id >= USER_BASE;
  const targetOf = id => (+id >= USER_BASE ? `u:${+id - USER_BASE}` : `d:${+id}`);
  const idOfTarget = t => (t.startsWith("u:") ? USER_BASE + +t.slice(2) : +t.slice(2));

  C.api = async (path, data, method) => {
    const opt = { method: method || (data ? "POST" : "GET"), credentials: "same-origin", headers: { Accept: "application/json" } };
    if (data) { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(data); }
    let res;
    try { res = await fetch("api/" + path, opt); }
    catch { throw Object.assign(new Error("You seem to be offline. Check your connection and try again."), { code: "offline" }); }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(json.message || "Something went wrong. Please try again."), { status: res.status, code: json.error });
    return json;
  };

  if (C.server) {
    // Data that belongs to one account; cleared when a different account signs in on this browser.
    const USER_KEYS = ["liked", "supered", "supermatched", "passed", "sl-day", "ratings", "giftlog", "follows", "gchats", "gread",
      "support", "sread", "packets", "srv-packets", "srv-reviews", "groups", "blocked", "my-menu", "swipe-filters", "coins"];
    const meNow = () => { const v = ls.get("me", null); return v && v.id ? v : null; };
    const saveMe = patch => { const me = meNow(); if (me) ls.set("me", { ...me, ...patch }); };
    const paintCoins = n => $$("[data-coins]").forEach(e => (e.textContent = n.toLocaleString()));
    const likedBy = () => new Set((meNow()?.likedBy || []).map(u => USER_BASE + u));

    // ----- Real members, merged in front of the demo members -----
    const realMember = u => {
      const id = USER_BASE + u.id, now = Date.now();
      const seen = Date.parse(u.lastSeen) || now, joined = Date.parse(u.joinedAt) || now;
      return {
        id, uid: u.id, real: true, g: u.g || "", name: u.name, age: u.age ?? "", file: "",
        face: u.photos[0], avatar: u.photos[0], photoUrls: u.photos, scenes: [], photos: u.photos.length,
        online: now - seen < 5 * MIN, activeMins: Math.max(1, Math.round((now - seen) / MIN)),
        verified: !!u.verified, joinedDays: Math.max(0, Math.floor((now - joined) / DAY)),
        look: u.look || "", ints: u.ints || [], job: u.job || "", height: u.height || "", langs: u.langs || [],
        drinks: u.drinks || "", exercise: u.exercise || "", sign: u.sign || "", prompts: u.prompts || [],
        likesYou: likedBy().has(id), distSeed: (u.id * 7919 % 1000) / 1000
      };
    };
    const mergePeople = people => {
      C.members.filter(m => m.real).forEach(m => byId.delete(m.id));
      // People without a photo can't be shown in a photo feed, so they appear once they add one.
      const real = (Array.isArray(people) ? people : []).filter(u => u && u.id && u.name && u.photos?.length).map(realMember);
      real.forEach(m => byId.set(m.id, m));
      C.members = [...real, ...C.members.filter(m => !m.real)];
    };
    mergePeople(ls.get("people", []));
    C.syncPeople = async () => {
      try { const r = await C.api("people"); ls.set("people", r.people); mergePeople(r.people); } catch {}
    };

    // ----- Your account -----
    const applyMe = me => {
      if (ls.get("uid", null) !== me.id) { USER_KEYS.forEach(k => ls.del(k)); ls.set("uid", me.id); }
      ls.set("me", me);
      liked.clear(); supered.clear();
      for (const l of me.likes || []) { const id = idOfTarget(l.target); liked.add(id); if (l.super) supered.add(id); }
      ls.set("liked", [...liked]); ls.set("supered", [...supered]);
      const by = likedBy();
      C.members.forEach(m => m.real && (m.likesYou = by.has(m.id)));
      paintCoins(me.coins);
      paintBadges();
    };
    C.session = meNow;
    C.findAccount = () => null;
    const enter = async r => { applyMe(r.me); await C.syncPeople(); return r.me; };
    C.loginServer = (email, password) => C.api("auth", { action: "login", email, password }).then(enter);
    C.signupServer = async (fields, photos = []) => {
      const { email, password, name, dob, ...profile } = fields;
      const me = await C.api("auth", { action: "signup", email, password, name, dob, profile }).then(enter);
      if (photos.length && !(await C.updateMe({ photos }))) C.flash("Your account is ready, but your photos didn't upload. Add them again in Edit profile.");
      return me;
    };
    C.demoLogin = () => C.api("auth", { action: "demo" }).then(enter);
    C.resetDemoProfile = () => {};
    C.logout = async () => {
      await C.api("auth", { action: "logout" }).catch(() => {});
      ls.del("me");
      C.flash("You've been logged out");
      location.href = "index.html";
    };
    const upload = async src => (src && src.startsWith("data:") ? (await C.api("photo", { data: src })).url : src);
    // Saves profile changes on the server (photos are uploaded first). Resolves to true or false.
    C.updateMe = async patch => {
      const p = { ...patch };
      delete p.avatar;
      try {
        if (Array.isArray(p.photos)) p.photos = (await Promise.all(p.photos.map(upload))).filter(Boolean);
        applyMe((await C.api("me", p, "PATCH")).me);
        C.updateMe.error = "";
        return true;
      } catch (e) {
        C.updateMe.error = e.message;
        return false;
      }
    };
    const refreshMe = async () => {
      try {
        const r = await C.api("me");
        applyMe(r.me);
        if (r.refunded) C.toast(`${r.refunded} unclaimed coins from your red packets came back to you`, 4000);
        document.dispatchEvent(new CustomEvent("cx:me"));
      } catch (e) {
        if (e.status === 401) { ls.del("me"); C.flash("Please log in again"); location.reload(); }
      }
    };
    C.refreshMe = refreshMe;

    // ----- Coins -----
    C.coins = () => meNow()?.coins ?? 0;
    C.setCoins = n => { saveMe({ coins: n }); paintCoins(n); };
    const fail = e => { C.toast(e.message, 3500); refreshMe(); };
    C.buyCoins = async pack => { const r = await C.api("wallet", { action: "buy", pack }); C.setCoins(r.coins); return r.coins; };
    // Gifts and price-list requests on Live: taken from your balance straight away, confirmed by the server.
    C.payLive = (stream, kind, item, price) => {
      if (!C.spend(price)) return false;
      C.api("gifts", { stream: String(stream), kind, item, price }).then(r => C.setCoins(r.coins), fail);
      return true;
    };

    // ----- Likes -----
    const syncLike = (id, extra) => C.api("likes", { target: targetOf(id), ...extra }).then(r => {
      C.setCoins(r.coins);
      const m = C.member(id);
      if (r.match && m && !m.likesYou) { m.likesYou = true; paintBadges(); C.toast(`It's a match with ${m.name}! Say hi in a group you share.`, 4000); }
    }, fail);
    const like0 = C.like, unlike0 = C.unlike, toggle0 = C.toggleLike;
    C.like = (id, o = {}) => { const res = like0(id, o); if (C.member(id)) syncLike(id, { super: !!o.superLike }); return res; };
    C.unlike = id => { unlike0(id); syncLike(id, { undo: true }); };
    C.toggleLike = id => {
      if (!C.member(id) || C.DEMO_MATCHES.includes(+id)) return toggle0(id);
      toggle0(id);
      syncLike(id, liked.has(+id) ? {} : { undo: true });
    };
    C.superLeft = () => meNow()?.freeSupersLeft ?? 0;
    C.useFreeSuper = () => saveMe({ freeSupersLeft: Math.max(0, C.superLeft() - 1) });

    // ----- Red packets between real members -----
    const srv = new Map((ls.get("srv-packets", []) || []).map(p => [p.id, p]));
    const saveSrv = () => ls.set("srv-packets", [...srv.values()].sort((a, b) => b.ts - a.ts).slice(0, 80));
    const ingest = raw => {
      const who = w => (w === "me" ? "me" : USER_BASE + Number(w));
      const p = { ...raw, server: true, from: who(raw.from), claims: raw.claims.map(c => ({ ...c, who: who(c.who) })) };
      C.know(p.from, raw.fromName, raw.fromPhoto);
      p.claims.forEach(c => C.know(c.who, c.name, c.photo));
      srv.set(p.id, p);
      return p;
    };
    srv.forEach(p => { C.know(p.from, p.fromName, p.fromPhoto); p.claims.forEach(c => C.know(c.who, c.name, c.photo)); });
    C.packet = id => srv.get(id) || C.localPacket(id);
    C.loadPacket = async id => { const p = ingest((await C.api("packets?id=" + encodeURIComponent(id))).packet); saveSrv(); return p; };
    C.loadGroupPackets = async gid => {
      const r = await C.api("packets?group=" + encodeURIComponent(gid));
      r.packets.forEach(ingest);
      saveSrv();
      return r.packets.length;
    };
    C.sendPacket = async ({ gid, mode, count, total, greeting }) => {
      const r = await C.api("packets", { action: "create", group: gid, mode, count, total, greeting });
      const p = ingest(r.packet);
      saveSrv();
      C.setCoins(r.coins);
      return p;
    };
    const open0 = C.openPacket;
    C.openPacket = async pid => {
      if (!srv.has(pid)) return open0(pid);
      try {
        const r = await C.api("packets", { action: "claim", id: pid });
        ingest(r.packet); saveSrv();
        C.setCoins(r.coins);
        return r.amount;
      } catch (e) {
        C.toast(e.message, 3500);
        await C.loadPacket(pid).catch(() => {});
        return 0;
      }
    };
    C.settlePackets = () => {};   // the server refunds expired packets (see refreshMe)
    C.gmsgs = gid => {
      const own = localMsgs(gid);
      const pk = [...srv.values()].filter(p => p.gid === gid).map(p => ({ type: "packet", pid: p.id, from: p.from, ts: p.ts }));
      return pk.length ? [...own, ...pk].sort((a, b) => a.ts - b.ts) : own;
    };

    // ----- Reviews -----
    const rate0 = C.rate, appReviews0 = C.appReviews;
    C.rate = (target, stars, text = "") => {
      const r = rate0(target, stars, text);
      // The demo account is shared by everyone, so its reviews stay on this device.
      if (!meNow()?.demo) C.api("reviews", { target: String(target), stars: r.stars, text: r.text }).catch(e => C.toast(e.message, 3500));
      return r;
    };
    C.loadReviews = async () => {
      const r = await C.api("reviews?target=app");
      const mine = r.reviews.find(x => x.who === "me");
      if (mine && !C.myRating("app")) { const all = ratings(); all.app = { stars: mine.stars, text: mine.text, ts: mine.ts }; ls.set("ratings", all); }
      ls.set("srv-reviews", r.reviews.filter(x => x.who !== "me"));
      return r;
    };
    C.appReviews = () => {
      const real = (ls.get("srv-reviews", []) || []).map(x => {
        const who = USER_BASE + Number(x.who);
        C.know(who, x.name, x.photo);
        return { who, stars: x.stars, text: x.text, ts: x.ts };
      });
      const base = appReviews0(), mine = base.filter(x => x.who === "me");
      return [...mine, ...real, ...base.filter(x => x.who !== "me")];
    };

    // Bring this page up to date with the server.
    if (meNow()) { refreshMe(); C.syncPeople(); }
  } else {
    C.buyCoins = async pack => { C.addCoins([100, 550, 1200, 2500, 6500, 14000][pack] || 0); return C.coins(); };
    C.payLive = (stream, kind, item, price) => C.spend(price);
  }

  // ---------- App shell ----------
  const page = document.body.dataset.page;
  function paintBadges() {
    const s = C.session();
    const counts = { messages: s ? C.totalUnread() : 0, swipe: s ? C.likesYouList().filter(m => !C.isLiked(m.id) && !C.isPassed(m.id)).length : 0 };
    $$("[data-badge]").forEach(b => { const n = counts[b.dataset.badge] || 0; b.textContent = n > 9 ? "9+" : n; b.hidden = !n; });
  }
  C.paintBadges = paintBadges;

  function shell() {
    const s = C.session();
    const nav = [["swipe", "swipe.html", "flame", "Swipe"], ["discover", "index.html", "compass", "Discover"], ["live", "live.html", "live", "Live"], ["messages", "messages.html", "chat", "Messages"]];
    const tabNav = nav;
    const cityPicker = `<label class="city">${ic("pin", 16)}<select data-city aria-label="Your city">${C.CITIES.map(c => `<option${c === C.city() ? " selected" : ""}>${c}</option>`).join("")}</select></label>`;
    const av = C.avatarOf(s);
    const avatar = (cls = "av-36") => `<span class="av ${cls}" style="${av ? `background-image:url(${av})` : ""}">${av ? "" : esc((s?.name || "?")[0])}</span>`;

    const side = document.createElement("aside");
    side.className = "side";
    side.innerHTML = `
      ${C.logo()}
      <nav class="nav" aria-label="Main">${nav.map(([k, h, i, l]) => `<a href="${h}"${k === page ? ' class="on" aria-current="page"' : ""}>${ic(i)}<span>${l}</span><b class="badge" data-badge="${k}" hidden></b></a>`).join("")}</nav>
      <div><span class="side-label">Your city</span>${cityPicker}</div>
      <div class="side-foot">
        <button class="theme-row install-row" data-install hidden>${ic("download", 18)}<span>Install the app</span></button>
        <button class="theme-row" data-theme-btn><span data-theme-ic></span><span data-theme-label></span></button>
        ${s ? `<div class="me${page === "me" ? " on" : ""}"><a href="profile.html?id=me">${avatar()}<span style="min-width:0"><b>${esc(s.name)}</b><small>View profile</small></span></a><a class="icon-btn" href="account.html" title="Settings" aria-label="Settings">${ic("settings", 18)}</a></div>`
            : `<div class="side-cta"><b>Someone nearby is waiting.</b><p>Create a free profile to like, match and chat.</p><a href="signup.html" class="btn btn-primary btn-block">Join free</a><a href="login.html" class="btn btn-ghost btn-block">Log in</a></div>`}
      </div>`;

    const top = document.createElement("header");
    top.className = "topbar";
    top.innerHTML = `${C.logo()}${cityPicker}<button class="icon-btn" data-install hidden aria-label="Install the app" title="Install the app">${ic("download", 19)}</button><button class="icon-btn" data-theme-btn aria-label="Toggle theme"><span data-theme-ic></span></button>`;

    const tab = document.createElement("nav");
    tab.className = "tabbar";
    tab.setAttribute("aria-label", "Main");
    tab.innerHTML = tabNav.map(([k, h, i, l]) => `<a href="${h}"${k === page ? ' class="on"' : ""}>${ic(i, 22)}${l}<b class="badge" data-badge="${k}" hidden></b></a>`).join("")
      + `<a href="${s ? "profile.html?id=me" : "login.html"}"${page === "account" || page === "me" ? ' class="on"' : ""}>${ic("user", 22)}${s ? "You" : "Log in"}</a>`;

    document.body.prepend(side, top);
    document.body.append(tab);
    paintBadges();
  }

  function ageGate() {
    if (ls.get("18", false)) return;
    const g = document.createElement("div");
    g.className = "agegate";
    g.setAttribute("role", "dialog");
    g.setAttribute("aria-modal", "true");
    g.innerHTML = `
      <div class="agegate-box">
        ${C.logo()}
        <h2 class="h3">For adults <em>only</em></h2>
        <p>eden is a dating and social community for people aged 18 and over. Please confirm your age to continue.</p>
        <button class="btn btn-primary btn-lg" data-age-ok>I'm 18 or older</button>
        <a class="textbtn" href="https://www.google.com">Leave</a>
        <p class="demo-note">Design demo: every member shown is AI-generated and fictional, and nothing you do here leaves your device.</p>
      </div>`;
    document.body.append(g);
    document.body.classList.add("lock");
    $("[data-age-ok]", g).focus();
  }

  // ---------- Page transitions ----------
  // A quick second tap can cut a cross-page transition short; that's expected, not an error.
  const quietVT = e => { const t = e.viewTransition; if (t) [t.ready, t.finished, t.updateCallbackDone].forEach(p => p?.catch(() => {})); };
  addEventListener("pageswap", quietVT);
  addEventListener("pagereveal", quietVT);

  // ---------- Broken images ----------
  document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.classList.add("img-broken"); }, true);

  // ---------- Global events ----------
  document.addEventListener("click", e => {
    const t = e.target;
    const lk = t.closest("[data-like]");
    if (lk) { e.preventDefault(); e.stopPropagation(); C.toggleLike(lk.dataset.like); return; }
    if (t.closest("[data-theme-btn]")) return C.flipTheme();
    if (t.closest("[data-install]")) return C.install();
    if (t.closest("[data-logout]")) return C.logout();
    if (t.closest("[data-demo]")) {
      Promise.resolve(C.demoLogin()).then(() => { C.flash("Signed in to the demo account"); location.reload(); }, err => C.toast(err.message, 4000));
      return;
    }
    if (t.closest("[data-age-ok]")) { ls.set("18", true); $(".agegate")?.remove(); document.body.classList.remove("lock"); return; }
    const pw = t.closest("[data-pw]");
    if (pw) { const i = pw.parentElement.querySelector("input"); i.type = i.type === "password" ? "text" : "password"; pw.setAttribute("aria-label", i.type === "password" ? "Show password" : "Hide password"); }
  });
  document.addEventListener("change", e => {
    if (e.target.matches("[data-city]")) { ls.set("city", e.target.value); C.flash(`Showing people in ${e.target.value}`); location.reload(); }
  });

  // ---------- Installable web app ----------
  let installEvent = null;
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // Install buttons show when the browser offers installing, or on iPhone/iPad (Add to Home Screen).
  C.paintInstall = () => $$("[data-install]").forEach(b => (b.hidden = standalone() || !(installEvent || isIOS)));
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvent = e; C.paintInstall(); });
  addEventListener("appinstalled", () => { installEvent = null; C.paintInstall(); C.toast("eden is installed. Open it from your home screen or apps.", 4000); });
  C.install = async () => {
    if (installEvent) {
      installEvent.prompt();
      await installEvent.userChoice.catch(() => {});
      installEvent = null;
      C.paintInstall();
    } else if (isIOS) {
      C.toast("Tap the Share button, then “Add to Home Screen”.", 5000);
    }
  };
  if (standalone()) document.documentElement.classList.add("standalone");
  const secure = location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  if ("serviceWorker" in navigator && secure) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  // ---------- Boot ----------
  if (!document.documentElement.dataset.theme) document.documentElement.dataset.theme = "dark";
  if (document.body.dataset.shell !== "none") shell();
  paintTheme();
  C.paintInstall();
  ageGate();
  try {
    const f = sessionStorage.getItem("cx-flash");
    if (f) { sessionStorage.removeItem("cx-flash"); setTimeout(() => C.toast(f), 250); }
  } catch {}
})();
