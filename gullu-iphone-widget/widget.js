// Gullu: a clay gullak that says how much money is left for today. Taps log rupees, the month's budget is a setting.
const CATS = [["Khana", "fork-knife", 100], ["Chai", "coffee", 20], ["Safar", "car", 50], ["Kirana", "shopping-cart", 100], ["Shop", "tag", 200], ["Masti", "ticket", 200]];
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
const streak = (markOf, today) => { if (markOf(today) === false) return 0; let n = 0; for (let day = markOf(today) ? today : today - 1; markOf(day) && n < 3660; day--) n++; return n; };
const hourOf = (ms, tz) => Number(formatOf("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(new Date(ms)));

// The log: 1 entry a day, { k: {category: rupees}, s: [[category, rupees], ...] }. s holds today's taps, for Undo.
const total = d => (d ? Object.values(d.k).reduce((a, b) => a + b, 0) : 0);
function sums(ctx) {
  const log = ctx.state.log, today = dayOf(ctx.now, ctx.timeZone), { year, month } = partsOf(today), dim = daysInMonth(year, month), from = dayAt(year, month, 1), end = from + dim;
  const first = Math.min(today, ...Object.keys(log).map(Number)), start = Math.max(from, first);
  const budget = settingsOf(ctx).budget * (end - start) / dim; // a month that starts midway gets its share
  let before = 0; const by = {};
  for (let d = start; d <= today; d++) { if (d < today) before += total(log[d]); for (const c in log[d]?.k ?? {}) by[c] = (by[c] ?? 0) + log[d].k[c]; }
  const now = log[today], spent = total(now), left = end - today, allow = Math.max(0, (budget - before) / left), broke = budget - before - spent < 0;
  const safe = broke ? budget - before - spent : Math.floor(allow - spent);
  return { today, now, spent, left, allow, safe, broke, by, month: before + spent, rest: Math.max(0, budget - before - spent), days: streak(d => (log[d] ? true : undefined), today), cur: now?.s.at(-1)?.[0], share: allow > 0 ? Math.max(0, Math.min(1, safe / allow)) : 0 };
}
function moodOf(ctx, m) {
  const h = hourOf(ctx.now, ctx.timeZone), pick = list => list[m.today % list.length];
  if (m.broke) return ["cry", pick(["Budget khatam. Ab Maggi hi family.", "Main toot gaya, bhai. Literally."])];
  if (m.safe < 0) return ["sad", pick(["UPI PIN bhool jao, aaj ke liye.", "Kal wale tum naraaz honge."])];
  if (m.now && !m.spent) return ["wow", "Zero kharcha? Kaun ho tum?"];
  if ((m.now?.k.Chai ?? 0) >= 60) return ["side", "Khoon mein ab sirf adrak hai."];
  if (m.share < 0.35) return ["side", pick(["Dheere bhai, din abhi baaki hai.", "Main dekh raha hoon, haan."])];
  if (m.spent) return ["ok", pick(["Likh liya. Judge bhi kar liya.", "Control mein ho? Shak hai mujhe."])];
  if (h >= 23 || h < 6) return ["zz", "Zzz… kharcha kal, abhi so jao."];
  return ["ok", m.days ? "Aaj ka likho, streak bachao." : "Pehla kharcha likho, darr mat."];
}

const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
const hero = (m, font, tight) => VStack({ align: "leading", spacing: 2, ...LEFT }, second(m.broke ? (tight ? "Over" : "Budget paar") : m.safe < 0 ? (tight ? "Zyada" : "Aaj zyada") : "Aaj bacha"),
  t(rs(Math.abs(m.safe)), font < 34 && rs(m.safe).length > 6 ? 20 : font, "bold", { minScale: 0.6, contentTransition: "numericText", accentable: true, privacy: true, ...LEFT }));

// Gullu. The clay is see-through, so face and level also hold on a tinted Home Screen.
const FACE = {
  ok: [["M", 0.41, 0.66], ["Q", 0.5, 0.76, 0.59, 0.66]], wow: [["M", 0.4, 0.65], ["Q", 0.5, 0.84, 0.6, 0.65], ["Z"]], side: [["M", 0.44, 0.7], ["L", 0.58, 0.67]],
  sad: [["M", 0.42, 0.73], ["Q", 0.5, 0.64, 0.58, 0.73]], cry: [["M", 0.4, 0.74], ["Q", 0.5, 0.62, 0.6, 0.74]], zz: [["M", 0.45, 0.69], ["L", 0.55, 0.69]] };
const LIDS = [["M", 0.27, 0.53], ["Q", 0.33, 0.59, 0.39, 0.53], ["M", 0.61, 0.53], ["Q", 0.67, 0.59, 0.73, 0.53]], BROWS = [["M", 0.26, 0.44], ["L", 0.38, 0.4], ["M", 0.74, 0.44], ["L", 0.62, 0.4]];
function gullu(mood, share, s) {
  const pen = d => Path({ d, width: s, height: s, stroke: INK, lineWidth: Math.max(2, s * 0.035), lineCap: "round" }), b = s * 0.82;
  const dot = x => Circle({ fill: INK, width: s * 0.1, height: s * 0.1, offset: { x: s * x, y: s * 0.03 } });
  return ZStack({ width: s, height: s, label: "Gullu, " + { ok: "khush", wow: "hairaan", side: "shak mein", sad: "udaas", cry: "ro raha hai", zz: "so raha hai" }[mood] },
    RoundedRectangle({ radius: s * 0.06, fill: { color: CLAY, opacity: 0.6 }, width: s * 0.4, height: s * 0.12, offset: { y: s * -0.39 } }),
    ZStack({ align: "bottom", width: s, height: b, cornerRadius: s * 0.4, offset: { y: s * 0.09 } }, Rectangle({ fill: { color: CLAY, opacity: 0.3 } }), Rectangle({ fill: { color: CLAY, opacity: 0.5 }, height: b * share })),
    [-0.3, 0.3].map(x => Ellipse({ fill: { color: "#FF8FA3", opacity: 0.75 }, width: s * 0.14, height: s * 0.09, offset: { x: s * x, y: s * 0.14 } })),
    pen([["M", 0.4, 0.24], ["L", 0.6, 0.24]]), mood === "zz" ? pen(LIDS) : [dot(-0.17), dot(0.17)], mood === "sad" || mood === "cry" ? pen(BROWS) : null, pen(FACE[mood]));
}

// Controls
const key = (action, args, o, ...kids) => Button({ action, args, maxWidth: "infinity", ...(o?.say ? { label: o.say } : {}) }, HStack({ spacing: 6, maxWidth: "infinity", height: 40, background: WELL, cornerRadius: 14, ...o, say: undefined }, kids));
const plus = (by, cat, o) => key("add", { by, cat }, o, t("+₹" + by, 15, "semibold", { minScale: 0.8, ...(o?.ink ? { color: o.ink } : {}) }));
const back = (m, o = {}) => (m.now?.s.length ? key("undo", {}, o, Icon("arrow-bend-up-left", { label: "Undo", font: 17, weight: "semibold", color: INK })) : key("zero", {}, o, t("Zero", 13, "semibold", { minScale: 0.8, label: "Aaj zero kharcha" })));
const steps = (ctx, all) => { const q = settingsOf(ctx).quickAddAmount, i = all.reduce((best, v, n) => (Math.abs(v - q) < Math.abs(all[best] - q) ? n : best), 0); return all.map((v, n) => (n === i ? q : v)); };
const amounts = (ctx, m, all) => HStack({ spacing: 8 }, steps(ctx, all).map(by => key("add", { by }, {}, t("+" + by, 13, "semibold", { minScale: 0.8 }))), back(m));
const pads = (m, words, height) => [0, 3].map(i => HStack({ spacing: 8 }, CATS.slice(i, i + 3).map(([name, icon, by]) => {
  const on = m.cur === name, color = on ? GROUND : INK;
  return key("pick", { cat: name }, { say: name + ", " + by + " rupaye" + (on ? ", chalu" : ""), height, spacing: 8, background: on ? INK : WELL }, Icon(icon, { font: 17, style: on ? "fill" : "bold", color }),
    words ? VStack({ align: "leading", spacing: 0 }, t(name, 13, "semibold", { color }), t("+₹" + by, 13, "regular", { color })) : null);
})));

// History
function week(ctx, m, h) {
  const days = Array.from({ length: 7 }, (_, i) => m.today - 6 + i), got = days.map(d => total(ctx.state.log[d])), top = Math.max(1, ...got);
  return HStack({ spacing: 0 }, days.map((d, i) => [i ? Spacer({ minLength: 0 }) : null, VStack({ spacing: 6, width: 32 },
    ZStack({ align: "bottom", width: 18, height: h, frameAlign: "bottom" }, Capsule({ width: 18, height: Math.max(18, h * got[i] / top), fill: d === m.today ? INK : got[i] ? { color: CLAY, opacity: 0.6 } : { color: INK, opacity: 0.18 } })),
    t(["R", "S", "M", "B", "G", "S", "S"][partsOf(d).weekday], 13, d === m.today ? "semibold" : "regular", { label: ["Ravivar", "Somvar", "Mangalvar", "Budhvar", "Guruvar", "Shukravar", "Shanivar"][partsOf(d).weekday] + ", " + rs(got[i]), color: d === m.today ? INK : SOFT }))]));
}
function split(m, n) { // where the month's money went
  const rows = [...CATS.map(c => c[0]), REST].map(c => [c, m.by[c] ?? 0]).sort((a, b) => b[1] - a[1]).slice(0, n), top = Math.max(1, rows[0][1]);
  return rows.map(([name, v]) => HStack({ spacing: 8, height: 20 }, t(name, 13, "semibold", { width: 52, frameAlign: "leading" }),
    ZStack({ align: "leading", ...LEFT }, Capsule({ height: 8, maxWidth: "infinity", fill: { color: INK, opacity: 0.15 } }), v ? Capsule({ height: 8, width: Math.max(8, 156 * v / top), fill: INK }) : null),
    second(rs(v), 13, { width: 76, frameAlign: "trailing", minScale: 0.8, privacy: true })));
}
const head = (s, right) => HStack({ spacing: 8 }, t(s, 17, "semibold", LEFT), right ? second(right, 15, { privacy: true }) : null);

widget = {
  layout: 2,
  settings: {
    budget: { title: "Budget", type: "number", min: 500, max: 500000, step: 500, default: 15000 },
    quickAddAmount: { title: "Quick add amount", type: "number", min: 5, max: 1000, step: 5, default: 50 },
  },
  initialState: { log: {} }, refreshMinutes: 720,
  // Midnight starts a new day, 6:00 wakes Gullu, 23:00 puts him to sleep.
  timeline(ctx) { const d = new Date(ctx.now); return [0, 1, 2].flatMap(n => [0, 6, 23].map(h => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime() + 1000)).filter(at => at > ctx.now).map(at => ({ at, state: {} })); },
  actions: {
    add(ctx, a) {
      const day = dayOf(ctx.now, ctx.timeZone), log = ctx.state.log, last = log[day]?.s.at(-1)?.[0], by = Math.round(+a?.by || 50), cat = a?.cat ?? (last && last !== "zero" ? last : REST);
      if (total(log[day]) + by > 999999) return;
      const d = (log[day] ??= { k: {}, s: [] });
      d.k[cat] = (d.k[cat] ?? 0) + by; d.s = [...d.s, [cat, by]].slice(-60);
      for (const k of Object.keys(log)) if (+k < day - 370) delete log[k]; else if (+k < day) log[k].s = [];
    },
    pick(ctx, a) { const c = CATS.find(x => x[0] === a?.cat); if (c) widget.actions.add(ctx, { by: c[2], cat: c[0] }); },
    zero(ctx) { ctx.state.log[dayOf(ctx.now, ctx.timeZone)] ??= { k: {}, s: [["zero", 0]] }; },
    undo(ctx) {
      const day = dayOf(ctx.now, ctx.timeZone), d = ctx.state.log[day], tap = d?.s.pop();
      if (!tap) return;
      if (tap[1]) { d.k[tap[0]] -= tap[1]; if (d.k[tap[0]] <= 0) delete d.k[tap[0]]; }
      if (!d.s.length && !total(d)) delete ctx.state.log[day];
    },
  },
  leftOut: { small: ["pick"] },
  render(ctx) {
    const f = ctx.family, m = sums(ctx), [mood, says] = moodOf(ctx, m), gap = Spacer({ minLength: 8 }), out = { margin: { horizontal: -4 } };
    const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: INK, color: INK, design: "rounded", lineGap: 3, padding: 4, ...FULL };
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0 },
      HStack({ align: "top", spacing: 4 }, hero(m, 28, true), VStack({ margin: { top: -4, trailing: -6 } }, gullu(mood, m.share, 52))), gap,
      HStack({ spacing: 8, margin: { horizontal: -4, bottom: -4 } }, plus(settingsOf(ctx).quickAddAmount, REST, { background: INK, ink: GROUND, width: 78 }), back(m)));
    if (f === "medium") return HStack({ ...root, spacing: 12 },
      VStack({ align: "leading", spacing: 0, width: 110, maxHeight: "infinity" }, hero(m, 28), Spacer({ minLength: 0 }),
        HStack({ spacing: 6, margin: { leading: -4, bottom: -4 } }, gullu(mood, m.share, 64), VStack({ align: "leading", spacing: 4, ...LEFT }, second("Kharch", 13), t(rs(m.spent), 13, "semibold", { minScale: 0.7, privacy: true })))),
      VStack({ spacing: 8, ...FULL, margin: { vertical: -4, trailing: -4 } }, pads(m, false, 37), amounts(ctx, m, [10, 50, 100])));
    const top = VStack({ align: "leading", spacing: 8 },
      HStack({ spacing: 8 }, VStack({ align: "leading", spacing: 6, ...LEFT }, hero(m, 34), second(rs(m.rest) + " · " + m.left + " din baaki", 15, { minScale: 0.8, privacy: true })), gullu(mood, m.share, 96)),
      t(says, 15, "semibold", LEFT));
    const line = HStack({ spacing: 8 }, second("Aaj " + rs(m.spent) + " kharch", 15, { privacy: true, ...LEFT }), t(m.days ? m.days + " din streak" : "Streak shuru karo", 15, "semibold"));
    const main = [top, gap, VStack({ spacing: 8, ...out }, pads(m, true, 44)), gap, line, gap, VStack({ margin: { horizontal: -4, bottom: f === "extraLarge" ? 0 : -4 } }, amounts(ctx, m, [10, 50, 100, 500]))];
    if (f === "large") return VStack({ ...root, align: "leading", spacing: 0 }, main);
    const history = h => [head("Pichle 7 din"), Spacer({ minLength: 8 }), week(ctx, m, h)];
    if (f === "extraLarge") return VStack({ ...root, align: "leading", spacing: 0 }, main, Spacer({ minLength: 12 }), history(44), Spacer({ minLength: 12 }), VStack({ spacing: 4 }, split(m, 3)));
    return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 0, ...FULL }, main),
      VStack({ align: "leading", spacing: 0, ...FULL }, history(84), gap, head("Is mahine", rs(m.month)), gap, VStack({ spacing: 4 }, split(m, 5))));
  },
  extraWide: ctx => widget.render(ctx),
  control: ctx => { const by = settingsOf(ctx).quickAddAmount; return { title: "+₹" + by + " likho", value: "Aaj " + rs(sums(ctx).spent), icon: "coins", action: "add", args: { by, cat: REST }, privacy: true }; },
  lockScreen: {
    circular: ctx => { const m = sums(ctx); return Gauge({ value: m.share, max: 1, valueLabel: m.safe < 0 ? "Over" : rs(m.safe), label: "Aaj bacha", style: "circularCapacity", privacy: true }); },
    rectangular: ctx => { const m = sums(ctx); return VStack({ align: "leading", spacing: 3, ...LEFT }, Text(m.broke ? "Budget paar" : m.safe < 0 ? "Aaj zyada" : "Aaj bacha", { font: 15, weight: "semibold" }), Text(rs(Math.abs(m.safe)) + " · " + m.left + " din", { font: 15, lineLimit: 1, minScale: 0.6, privacy: true }), Progress({ value: m.share, total: 1, privacy: true })); },
    inline: ctx => { const m = sums(ctx); return Text(m.safe < 0 ? rs(-m.safe) + " zyada kharch" : "Aaj " + rs(m.safe) + " bacha", { privacy: true, lineLimit: 1 }); },
  },
};
