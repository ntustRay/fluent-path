// Study records stay in the existing version-1 backup. Media is stored separately in IndexedDB.
const plain = (x) => x && typeof x === "object" && !Array.isArray(x);
const num = (x) => (Number.isSafeInteger(x) && x >= 0 ? x : 0);
const cleanId = (x) =>
  typeof x === "string" &&
  /^[a-z0-9-]+(?:~[a-z0-9-]+)?$/.test(x) &&
  x.length < 100 &&
  !["constructor", "prototype", "__proto__"].includes(x);
const historyRow = (x) =>
  plain(x) &&
  Array.isArray(x.levels) &&
  x.levels.length === 4 &&
  x.levels.every((n) => n === null || ["A1", "A2", "B1", "B2"].includes(n)) &&
  typeof x.day === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(x.day);
function readRound(r) {
  if (
    !plain(r) ||
    typeof r.key !== "string" ||
    !/^[a-z0-9/-]{1,120}$/.test(r.key) ||
    !Array.isArray(r.order) ||
    !r.order.length ||
    r.order.length > 32 ||
    !r.order.every((n) => Number.isInteger(n) && n >= 0 && n < 32)
  )
    return null;
  if (!Number.isInteger(r.cursor) || r.cursor < 0 || r.cursor >= r.order.length) return null;
  return {
    key: r.key,
    order: r.order,
    cursor: r.cursor,
    score: Math.min(r.cursor, num(r.score)),
    v: r.v === 1 ? 1 : 0,
    wrong: r.wrong === true,
    help: r.help === true,
  };
}
export function readLearning(input) {
  const p = plain(input) ? input : {},
    records = {},
    drafts = {};
  for (const [key, r] of Object.entries(plain(p.records) ? p.records : {})) {
    if (!cleanId(key) || !plain(r)) continue;
    records[key] = {
      pass: r.pass === true,
      tries: num(r.tries),
      errors: num(r.errors),
      due: typeof r.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.due) ? r.due : "",
      stage: Math.min(3, num(r.stage)),
      place: cleanId(r.place) ? r.place : "",
      at: num(r.at),
      aided: r.aided === true,
    };
  }
  for (const [key, value] of Object.entries(plain(p.drafts) ? p.drafts : {}))
    if (cleanId(key) && typeof value === "string") drafts[key] = value.slice(0, 1200);
  const history = Array.isArray(p.history)
    ? p.history
        .filter(historyRow)
        .slice(-50)
        .map(({ day, levels }) => ({ day, levels }))
    : [];
  return {
    records,
    drafts,
    history,
    round: readRound(p.round),
    mode: [0, 1, 2].includes(p.mode) ? p.mode : 1,
    english: p.english === true,
    home: p.home === true,
    last:
      typeof p.last === "string" && /^(?:course|build|world|topics|level|coach)(?:\/[a-z0-9-]+){0,3}$/.test(p.last)
        ? p.last
        : "",
    topic: cleanId(p.topic) ? p.topic : "daily",
    assessment:
      Array.isArray(p.assessment) &&
      p.assessment.length <= 16 &&
      p.assessment.every((v) => [-1, 0, 1].includes(v))
        ? p.assessment
        : [],
    writing: ["guided", "solo"].includes(p.writing) ? p.writing : "",
    speaking: ["guided", "solo"].includes(p.speaking) ? p.speaking : "",
  };
}
export function nextDate(day, n) {
  const d = new Date(day + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function record(state, key, pass, day, place = "", aided = false) {
  const map = state.path.records,
    old = map[key];
  const r = old || { pass: false, tries: 0, errors: 0, due: "", stage: 0, place: "", at: 0, aided: false };
  r.tries++;
  r.at = Date.now();
  r.place = place;
  r.aided = aided;
  const today = (state.days[day] ??= { answers: 0, correct: 0, rounds: 0 });
  today.answers++;
  if (!pass) {
    r.errors++;
    r.stage = 0;
    r.due = nextDate(day, 1);
    r.pass = false;
  } else {
    today.correct++;
    const first = !old || !r.pass;
    if (first && r.tries === r.errors + 1) state.xp += 5;
    if (first || aided) {
      r.stage = 0;
      r.due = nextDate(day, 1);
    } else if (r.due && r.due <= day) {
      r.stage++;
      r.due = r.stage === 3 ? "" : nextDate(day, [1, 3, 7][r.stage]);
      state.xp += 5;
    }
    r.pass = true;
  }
  map[key] = r;
  return r;
}
export const dueRows = (p, day) =>
  Object.entries(p.records)
    .filter(([, v]) => v.due && v.due <= day)
    .sort((a, b) => a[1].due.localeCompare(b[1].due));
export const normalizeWord = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/^(a|an|the)\s+/, "")
    .replace(/[.!?]+$/, "")
    .replace(/[‐‑–-]/g, " ")
    .replace(/\s+/g, " ");
export function accepts(word, guess, variant) {
  const names = [...word.words];
  if (word.forms) names.push(word.forms[variant][0]);
  if (word.id === "school-0" && !variant) names.push("blackboard");
  return names.map(normalizeWord).includes(normalizeWord(guess));
}
export function shuffled(array) {
  const items = [...array];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
export const practices = ["listen", "recall", "spell", "variation", "sentence"];
export function suggestedMode(p) {
  const levels = p.history.at(-1)?.levels.filter(Boolean) || [];
  if (!levels.length) return 1;
  if (levels.includes("A1") || levels.filter((x) => x === "A2").length >= 2) return 0;
  return levels.every((l) => l === "B2") ? 2 : 1;
}
