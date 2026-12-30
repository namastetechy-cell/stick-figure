// Gullu Kharcha: type an amount on the keypad, then tap what it was for. That saves it.
const CATS = [["Khana", "fork-knife"], ["Chai", "coffee"], ["Safar", "car"], ["Kirana", "shopping-cart"], ["Shop", "tag"], ["Aur", "dots-three"]];
const REST = "Aur"; // money with no category
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const P = (light, dark) => ({ light, dark });
const GROUND = P("#FFD873", "#4B2844"), WELL = P("#FFF1CC", "#6E4166"), INK = P("#4A1730", "#FFEAF0"), SOFT = P("#4A1730D0", "#FFEAF0C8"), CLAY = P("#C4302B", "#FF9A6E");
const rs = n => "₹" + new Intl.NumberFormat("en-IN").format(Math.round(n));

// from start.js, as they are
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  const p = {};
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const daysInMonth = (year, month) => partsOf(dayAt(year, month + 1, 0)).n;
const hourOf = (ms, tz) => Number(formatOf("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(new Date(ms)));

// The log: 1 entry a day, { k: {category: rupees}, s: [[category, rupees], ...] }. s holds today's entries, for Undo.
const total = d => (d ? Object.values(d.k).reduce((a, b) => a + b, 0) : 0);
function sums(ctx) {
  const today = dayOf(ctx.now, ctx.timeZone), now = ctx.state.log[today], by = {};
  for (let d = today - partsOf(today).n + 1; d <= today; d++) for (const [c, v] of Object.entries(ctx.state.log[d]?.k ?? {})) by[c] = (by[c] ?? 0) + v;
  return { today, now, spent: total(now), by, month: total({ k: by }), last: now?.s.at(-1) };
}
function write(ctx, cat, by) {
  const day = dayOf(ctx.now, ctx.timeZone), log = ctx.state.log, d = (log[day] ??= { k: {}, s: [] });
  d.k[cat] = (d.k[cat] ?? 0) + by; d.s = [...d.s, [cat, by]].slice(-60);
  for (const k of Object.keys(log)) if (+k < day - 370) delete log[k]; else if (+k < day) log[k].s = [];
}
const says = (s, m) => (s.amt ? "Kis par kharch hua?" : s.hint ? "Pehle amount likho" : m.last?.[1] ? m.last[0] + " " + rs(m.last[1]) + " likh liya" : "Kitna kharch hua?");
const moodOf = (ctx, m) => { const h = hourOf(ctx.now, ctx.timeZone); return ctx.state.amt ? "side" : m.spent ? "ok" : h >= 23 || h < 6 ? "zz" : "ok"; };

const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
// Gullu. The clay is see-through, so face and level also hold on a tinted Home Screen.
const FACE = {
  ok: [["M", 0.41, 0.66], ["Q", 0.5, 0.76, 0.59, 0.66]], wow: [["M", 0.4, 0.65], ["Q", 0.5, 0.84, 0.6, 0.65], ["Z"]], side: [["M", 0.44, 0.7], ["L", 0.58, 0.67]],
  zz: [["M", 0.45, 0.69], ["L", 0.55, 0.69]] };
const LIDS = [["M", 0.27, 0.53], ["Q", 0.33, 0.59, 0.39, 0.53], ["M", 0.61, 0.53], ["Q", 0.67, 0.59, 0.73, 0.53]];
function gullu(mood, share, s) {
  const pen = d => Path({ d, width: s, height: s, stroke: INK, lineWidth: Math.max(2, s * 0.035), lineCap: "round" }), b = s * 0.82;
  const dot = x => Circle({ fill: INK, width: s * 0.1, height: s * 0.1, offset: { x: s * x, y: s * 0.03 } });
  return ZStack({ width: s, height: s, label: "Gullu, " + { ok: "khush", wow: "hairaan", side: "shak mein", zz: "so raha hai" }[mood] },
    RoundedRectangle({ radius: s * 0.06, fill: { color: CLAY, opacity: 0.6 }, width: s * 0.4, height: s * 0.12, offset: { y: s * -0.39 } }),
    ZStack({ align: "bottom", width: s, height: b, cornerRadius: s * 0.4, offset: { y: s * 0.09 } }, Rectangle({ fill: { color: CLAY, opacity: 0.3 } }), Rectangle({ fill: { color: CLAY, opacity: 0.5 }, height: b * share })),
    [-0.3, 0.3].map(x => Ellipse({ fill: { color: "#FF8FA3", opacity: 0.75 }, width: s * 0.14, height: s * 0.09, offset: { x: s * x, y: s * 0.14 } })),
    pen([["M", 0.4, 0.24], ["L", 0.6, 0.24]]), mood === "zz" ? pen(LIDS) : [dot(-0.17), dot(0.17)], pen(FACE[mood]));
}

// Controls
const key = (action, args, o, ...kids) => Button({ action, args, hidden: o.off, maxWidth: "infinity", ...(o.say ? { label: o.say } : {}) }, HStack({ spacing: 8, maxWidth: "infinity", height: 38, background: WELL, cornerRadius: 14, ...o, say: undefined, off: undefined }, kids));
const back = (s, m, o) => key("back", {}, { ...o, off: !s.amt && !m.last }, Icon(s.amt ? "backspace" : "arrow-bend-up-left", { label: s.amt ? "Ek number hatao" : "Undo", font: 17, weight: "semibold", color: INK }));
const pad = (s, m, rows, height, font) => rows.map(row => HStack({ spacing: 8 }, row.map(d => (d === "<" ? back(s, m, { height }) : key("digit", { d }, { height }, t(d, font, "semibold"))))));
const cats = (s, height, words) => CATS.map(([name, icon]) => { // solid once there is an amount to save
  const on = s.amt > 0, color = on ? GROUND : INK;
  return key("save", { cat: name }, { height, background: on ? INK : WELL, say: on ? rs(s.amt) + " " + name + " par likho" : name, ...(words ? { padding: { horizontal: 12 } } : {}) }, Icon(icon, { font: 17, style: "bold", color }), words ? t(name, 15, "semibold", { color, ...LEFT }) : null);
});
const typed = (s, font, o) => t(rs(s.amt), font, "bold", { minScale: 0.6, color: s.amt ? INK : SOFT, contentTransition: "numericText", accentable: true, privacy: true, ...LEFT, ...o });

// History
function week(ctx, m, h) {
  const days = Array.from({ length: 7 }, (_, i) => m.today - 6 + i), got = days.map(d => total(ctx.state.log[d])), top = Math.max(1, ...got);
  return HStack({ spacing: 0 }, days.map((d, i) => [i ? Spacer({ minLength: 0 }) : null, VStack({ spacing: 6, width: 32 },
    ZStack({ align: "bottom", width: 18, height: h, frameAlign: "bottom" }, Capsule({ width: 18, height: Math.max(18, h * got[i] / top), fill: d === m.today ? INK : got[i] ? { color: CLAY, opacity: 0.6 } : { color: INK, opacity: 0.18 } })),
    t(["R", "S", "M", "B", "G", "S", "S"][partsOf(d).weekday], 13, d === m.today ? "semibold" : "regular", { label: ["Ravivar", "Somvar", "Mangalvar", "Budhvar", "Guruvar", "Shukravar", "Shanivar"][partsOf(d).weekday] + ", " + rs(got[i]), color: d === m.today ? INK : SOFT }))]));
}
function split(m, n) { // where the month's money went
  const rows = [...new Set([...CATS.map(c => c[0]), ...Object.keys(m.by)])].map(c => [c, m.by[c] ?? 0]).sort((a, b) => b[1] - a[1]).slice(0, n), top = Math.max(1, rows[0][1]);
  return rows.map(([name, v]) => HStack({ spacing: 8, height: 20 }, t(name, 13, "semibold", { width: 52, frameAlign: "leading" }),
    ZStack({ align: "leading", ...LEFT }, Capsule({ height: 8, maxWidth: "infinity", fill: { color: INK, opacity: 0.15 } }), v ? Capsule({ height: 8, width: Math.max(8, 156 * v / top), fill: INK }) : null),
    second(rs(v), 13, { width: 76, frameAlign: "trailing", minScale: 0.8, privacy: true })));
}
const head = (s, right) => HStack({ spacing: 8 }, t(s, 17, "semibold", LEFT), right ? second(right, 15, { privacy: true }) : null);

widget = {
  layout: 2,
  settings: { quickAddAmount: { title: "Quick add amount", type: "number", min: 5, max: 1000, step: 5, default: 50 } }, // the button of small
  initialState: { log: {}, amt: 0, hint: false }, refreshMinutes: 720,
  // Midnight starts a new day, 6:00 wakes Gullu, 23:00 puts him to sleep.
  timeline(ctx) { const d = new Date(ctx.now); return [0, 1, 2].flatMap(n => [0, 6, 23].map(h => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime() + 1000)).filter(at => at > ctx.now).map(at => ({ at, state: {} })); },
  actions: {
    digit(ctx, a) { const n = Number(String(ctx.state.amt) + String(a?.d ?? "")); ctx.state.hint = false; if (n <= 999999) ctx.state.amt = n; },
    save(ctx, a) {
      const s = ctx.state;
      if (!s.amt) { s.hint = true; return; }
      write(ctx, a?.cat ?? REST, s.amt); s.amt = 0; s.hint = false;
    },
    add(ctx, a) { write(ctx, REST, Math.round(+a?.by || 50)); },
    back(ctx) { // a typed digit, else the last entry of today
      const s = ctx.state, day = dayOf(ctx.now, ctx.timeZone), d = s.log[day];
      s.hint = false;
      if (s.amt) { s.amt = Math.floor(s.amt / 10); return; }
      const tap = d?.s.pop();
      if (!tap) return;
      if (tap[1]) { d.k[tap[0]] -= tap[1]; if (d.k[tap[0]] <= 0) delete d.k[tap[0]]; }
      if (!d.s.length && !total(d)) delete s.log[day];
    },
  },
  leftOut: { small: ["digit", "save"], medium: ["add"], large: ["add"], extraLarge: ["add"] },
  render(ctx) {
    const f = ctx.family, s = ctx.state, m = sums(ctx), gap = Spacer({ minLength: 8 }), q = settingsOf(ctx).quickAddAmount;
    const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: INK, color: INK, design: "rounded", lineGap: 3, padding: 4, ...FULL };
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0 },
      HStack({ align: "top", spacing: 4 }, VStack({ align: "leading", spacing: 2, ...LEFT }, second("Aaj"), t(rs(m.spent), rs(m.spent).length > 6 ? 20 : 28, "bold", { minScale: 0.6, contentTransition: "numericText", accentable: true, privacy: true, ...LEFT })),
        VStack({ margin: { top: -4, trailing: -6 } }, gullu(moodOf(ctx, m), 1, 52))), gap,
      HStack({ spacing: 8, margin: { horizontal: -4, bottom: -4 } }, key("add", { by: q }, { height: 40, background: INK, width: 78 }, t("+₹" + q, 15, "semibold", { color: GROUND, minScale: 0.8 })), back({ amt: 0 }, m, { height: 40 })));
    if (f === "medium") { const c = cats(s, 38, false); return HStack({ ...root, spacing: 12 },
      VStack({ spacing: 8, ...FULL, margin: { vertical: -4, leading: -4 } }, pad(s, m, [["1", "2", "3", "4"], ["5", "6", "7", "8"], ["9", "0", "00", "<"]], 38, 17)),
      VStack({ align: "leading", spacing: 8, width: 132, maxHeight: "infinity", margin: { vertical: -4, trailing: -4 } },
        HStack({ height: 38, ...LEFT }, typed(s, 28), s.amt ? null : VStack({ align: "trailing", spacing: 4, padding: { trailing: 4 } }, second("Aaj", 13), t(rs(m.spent), 13, "semibold", { minScale: 0.8, privacy: true }))),
        HStack({ spacing: 8 }, c.slice(0, 3)), HStack({ spacing: 8 }, c.slice(3)))); }
    const main = [HStack({ spacing: 8 }, VStack({ align: "leading", spacing: 2, ...LEFT }, second(says(s, m), 15, { minScale: 0.8 }), typed(s, 34)),
        VStack({ align: "trailing", spacing: 6 }, second("Aaj"), t(rs(m.spent), 15, "semibold", { privacy: true })), gullu(moodOf(ctx, m), 1, 60)), Spacer({ minLength: 12 }),
      HStack({ spacing: 12, margin: { horizontal: -4, bottom: f === "extraLarge" ? 0 : -4 } },
        VStack({ spacing: 8, ...LEFT }, pad(s, m, [["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"], ["00", "0", "<"]], 56, 20)),
        VStack({ spacing: 8, width: 112 }, cats(s, 34, true)))];
    if (f === "large") return VStack({ ...root, align: "leading", spacing: 0 }, main);
    const history = h => [head("Pichle 7 din"), gap, week(ctx, m, h)];
    if (f === "extraLarge") return VStack({ ...root, align: "leading", spacing: 0 }, main, Spacer({ minLength: 12 }), history(44), Spacer({ minLength: 12 }), VStack({ spacing: 4 }, split(m, 3)));
    return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 0, ...FULL }, main),
      VStack({ align: "leading", spacing: 0, ...FULL }, history(84), gap, head("Is mahine", rs(m.month)), gap, VStack({ spacing: 4 }, split(m, 5))));
  },
  extraWide: ctx => widget.render(ctx),
  control: ctx => { const by = settingsOf(ctx).quickAddAmount; return { title: "+₹" + by + " likho", value: "Aaj " + rs(sums(ctx).spent), icon: "coins", action: "add", args: { by }, privacy: true }; },
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Text("Aaj", { font: 13 }), Text(rs(sums(ctx).spent), { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6, privacy: true })),
    rectangular: ctx => { const m = sums(ctx); return VStack({ align: "leading", spacing: 0, ...LEFT }, Text("Aaj ka kharch", { font: 15, weight: "semibold" }), Text(rs(m.spent), { font: 15, lineLimit: 1, minScale: 0.6, privacy: true }), Text("Mahina " + rs(m.month), { font: 15, color: "secondary", lineLimit: 1, minScale: 0.6, privacy: true })); },
    inline: ctx => Text("Aaj " + rs(sums(ctx).spent) + " kharch", { privacy: true, lineLimit: 1 }),
  },
};
