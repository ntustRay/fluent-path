import { action, esc, say, link, plainTitle, meter, tabs } from "./controls.js";
import { createAlbum } from "./photos.js";
import { createCoach } from "./coach.js";
import { createDiagnosis } from "./diagnosis.js";
import { art, createWorld, relatedRoom } from "./world.js";
import { createStories, getCourse, completedSteps, modeLabels } from "./stories.js";
import { topics, courses, turns, dailyTurn } from "./data/catalog.js";
import { createBuilder } from "./builder.js";
import { skillNames } from "./data/placement.js";
import { getRoom, rooms } from "./data/places.js";
import { nextDate, dueRows, practices, record } from "./learning.js";
import { streak, dayKey } from "./model.js";
import { speak, stopSpeaking } from "./speech.js";

export const studyViews = [
  "map",
  "places",
  "world",
  "photos",
  "topics",
  "course",
  "build",
  "level",
  "progress",
  "coach",
  "toeic",
];
export function createStudio({ state, save, go, main, render, toast, note }) {
  const p = () => state.path,
    t = (zh, en) => (p().english ? en : zh);
  const mark = (key, pass, place, aided) => {
    record(state, key, pass, dayKey(), place, aided);
    save();
  };
  let epoch = 0,
    lastView = "";
  const refresh = () => {
    render();
  };
  async function listen(text, slow = false) {
    const ticket = ++epoch;
    try {
      await speak(text, { slow });
      return ticket === epoch;
    } catch (error) {
      if (ticket === epoch) toast(t(error.message, "Voice unavailable. Use a hint or skip."));
      return false;
    }
  }
  const api = { p, t, save, go, refresh, toast, note, mark, listen, day: dayKey };
  const world = createWorld(api),
    stories = createStories(api),
    builder = createBuilder(api),
    diagnosis = createDiagnosis(api),
    album = createAlbum(api),
    coach = createCoach(api);
  function recommendations() {
    const levels = p().history.at(-1)?.levels || [];
    const weakest = levels.map((x) => (x ? ["A1", "A2", "B1", "B2"].indexOf(x) : 9));
    const selected = weakest.indexOf(Math.min(...weakest));
    const weak =
      levels.length && weakest[selected] < 9
        ? ["world/living/recall", "track/grammar", "topics/" + p().topic, "world/living/listen"][selected]
        : "level";
    const resume = p().last || "topics/" + p().topic;
    const labels = [
      t("看圖回想", "Recall objects"),
      t("文法加練", "Grammar"),
      t("閱讀與對話", "Read and respond"),
      t("聽音找物", "Listen and find"),
    ];
    const review = dueRows(p(), dayKey());
    const next = review.map((row) => destination(...row)).find(Boolean);
    const starter = resume === "level" ? "topics/" + p().topic : resume;
    const today = dailyTurn(dayKey());
    return p().home
      ? [
          [5, "world/living/recall", t("看圖說出物品", "Name the objects")],
          [5, "library", t("句型跟讀", "Shadow phrases")],
          [
            10,
            "coach/" + (getCourse(resume.split("/")[1])?.id || p().topic + "-1"),
            t("角色對話與錄音", "Role-play and record"),
          ],
        ]
      : [
          [
            5,
            next?.url || "build/" + today.course.id + "/" + today.index,
            next ? t("到期複習", "Review due") : t("重組每日一句", "Build today’s reply"),
          ],
          [5, weak, weak === "level" ? t("開始程度診斷", "Start placement") : labels[selected]],
          [
            10,
            starter,
            p().last ? t("接續上次進度", "Resume learning") : t("生活情境對話", "Everyday conversations"),
          ],
        ];
  }
  function home() {
    const path = p(),
      remaining = dueRows(path, dayKey()).length;
    const today = dayKey();
    const { course, step, index } = dailyTurn(today);
    const challenge = "build/" + course.id + "/" + index;
    const complete = path.records[course.id + "~build" + index]?.pass;
    const last = path.last.split("/");
    const item = getCourse(last[1]) || getRoom(last[1]) || topics.find((o) => o.id === last[1]);
    const resume = path.last && item;
    const week = Array.from({ length: 7 }, (_, i) => nextDate(today, i - 6));
    const days = week.map((date) => state.days[date]?.answers || 0);
    const labels = t("日一二三四五六", "SMTWTFS");
    return `<div class="fp-title home-title"><h1>${t("今天的英文練習", "Today’s English")}</h1><div class="fp-actions">${link("settings", t("設定與備份", "Settings"), "quiet")}${action("english", t("全英文", "繁中"))}</div></div>
 <section class="daily-scene">
  <div class="daily-copy"><div class="day-kicker"><span>${t("每日一句", "Daily English")}</span> ${course.level}　${t(course.name, course.en)}</div>
    <h2 lang="en">${esc(step.ask)}</h2><p>${t(step.goal, "Your turn. Build a natural reply.")}</p>
    <div class="fp-actions">${link(challenge, complete ? t("再練一次", "Practice again") : t("重組回覆", "Build a reply"), "gold")}${say(step.ask, t("聽發音", "Listen"))}
    ${link("course/" + course.id + "/" + index, t("完整對話", "Conversation"), "outline")}</div>
  </div>
  <img src="./assets/hero-landscape.png" width="660" height="330" fetchpriority="high" alt="">
 </section>
 <div class="resume-bar"><img class="pixel" src="./assets/fox.png" width="38" height="38" alt="">
 <div><small>${resume ? t("繼續上次進度", "Continue learning") : t("第一次來？", "New here?")}</small><b>${resume ? esc(t(item.name, item.en)) : t("用 16 題找到適合你的起點", "Find your level in 16 questions")}</b></div>
 ${link(resume ? path.last : "level", resume ? t("繼續學習", "Resume") : t("程度診斷", "Placement"), "accent")}</div>
 <div class="fp-homeduo"><section class="fp-panel"><div class="fp-between"><h2>${t("今日 20 分鐘", "20-minute plan")}</h2>${tabs([t("通勤", "Commute"), t("居家", "Home")], Number(path.home), "routine")}</div>
 ${recommendations()
   .map(
     ([minutes, url, title], i) =>
       `<a class="fp-task" href="#${esc(url)}"><span>${minutes} min</span><b>${esc(title)}</b><em>${!path.home && !i && remaining ? remaining + " · " : ""}›</em></a>`,
   )
   .join("")}</section>
 <section class="fp-panel"><div class="fp-between"><h2>${t("學習足跡", "Activity")}</h2>${link("progress", t("完整紀錄", "Progress"), "quiet")}</div>
 <div class="week-chart" aria-label="${t("近七天作答數", "Answers in the last seven days")}">${week.map((date, i) => `<div class="${i === 6 ? "today" : ""}" title="${date} · ${days[i]}"><span>${days[i]}</span><i style="height:${Math.round((27 * days[i]) / Math.max(1, ...days)) + 4}px"></i><small>${i === 6 ? t("今天", "Today") : labels[new Date(date + "T12:00:00Z").getUTCDay()]}</small></div>`).join("")}</div>
 <div class="fp-metrics short"><div><b>${streak(state)}</b><small>${t("連續天數", "Day streak")}</small></div><div><b>${courses.reduce((n, c) => n + completedSteps(path, c), 0)}/${turns.length}</b><small>${t("對話任務", "Story turns")}</small></div><div><b>${remaining}</b><small>${t("場景與對話到期", "Reviews due")}</small></div></div>
 <div class="fp-actions">${link("notes", t("我的筆記", "Notes"))}${link("library", t("句型教材", "Phrases"))}${link("toeic", t("多益路線", "TOEIC"))}</div></section></div>
 <div class="fp-title"><h2>${t("主題對話", "Conversations")}</h2>${link("topics", t("全部 " + courses.length + " 門課", "All " + courses.length + " courses"), "quiet")}</div>
 <div class="quick-topics">${topics
   .map(
     (topic) =>
       `<a href="#topics/${topic.id}"><b>${t(topic.name, topic.en)}</b>${meter(
         topic.units.reduce((sum, c) => sum + completedSteps(path, c), 0),
         topic.units.length * 3,
       )}</a>`,
   )
   .join("")}</div>
 <div class="fp-title"><h2>${t("探索生活場景", "Explore your surroundings")}</h2>${link("places", t("看全部 67 個空間", "All 67 places"), "quiet")}</div>
 <div class="fp-strip">${rooms
   .slice(0, 4)
   .map(
     (r) =>
       `<a href="#world/${r.id}" class="fp-place"><div class="fp-thumb">${art(r)}</div><div class="fp-place-info"><b>${t(r.name, r.en)}</b><small>${t(r.en, "8 objects")}</small></div></a>`,
   )
   .join("")}</div>`;
  }
  function destination(key, r) {
    const [id, skill] = key.split("~"),
      c = getCourse(id),
      place = getRoom(r.place);
    if (c && /^build[012]$/.test(skill))
      return {
        url: "build/" + id + "/" + skill.at(-1),
        title: t("組句", "Build") + " · " + t(c.name, c.en) + " · " + (Number(skill.at(-1)) + 1),
      };
    if (c && c.steps[skill])
      return { url: "course/" + c.id + "/" + skill, title: t(c.name, c.en) + " · " + (Number(skill) + 1) };
    if (id.startsWith("photo-")) return { url: "photos/" + r.place, title: t("我的環境", "My photos") };
    if (!place) return null;
    if (skill?.startsWith("mission"))
      return {
        url: "world/" + place.id + "/mission",
        title: t(place.name, place.en) + " · " + t("任務", "Mission"),
      };
    const w = place.items.find((x) => x.id === id);
    if (!w || !practices.includes(skill)) return null;
    const other = relatedRoom(place.id, id);
    return {
      url: "world/" + other.room + "/" + skill + "/" + other.word,
      title: t(place.name, place.en) + " · " + t(w.zh, w.words[0]) + " · " + skill,
    };
  }
  function review() {
    const rows = Object.entries(p().records)
      .filter(([, r]) => r.due)
      .sort(([, a], [, b]) => a.due.localeCompare(b.due))
      .map(([k, r]) => ({ item: destination(k, r), r }))
      .filter((x) => x.item);
    const ready = rows.filter((x) => x.r.due <= dayKey());
    const entries = (list) =>
      list
        .map(
          ({ item, r }) =>
            `<a class="fp-task" href="#${esc(item.url)}"><b>${esc(item.title)}</b><small>${r.due} ›</small></a>`,
        )
        .join("");
    return `<section class="fp-narrow"><div class="fp-panel"><div class="fp-between"><h2>${t("場景與對話複習", "Scene and story review")} · ${ready.length}</h2>${link("notes", t("我的筆記", "Notes"))}</div><p class="fp-muted">${t("依 1、3、7 天間隔複習。有其他場景時會換地方出題。", "Review after 1, 3 and 7 days. Shared objects reappear in other locations.")}</p>
 ${entries(ready)}${rows.length > ready.length ? `<details><summary>${t("稍後到期", "Upcoming")} · ${rows.length - ready.length}</summary>${entries(rows.slice(ready.length))}</details>` : ""}</div></section>`;
  }
  function progress() {
    const path = p(),
      all = [...new Set(rooms.flatMap((r) => r.items.map((x) => x.id)))],
      mastered = all.filter((k) => practices.every((m) => path.records[k + "~" + m]?.pass)).length;
    const daily = Object.entries(state.days)
      .sort(([a], [b]) => b.localeCompare(a))
      .slice(0, 7);
    return `<div class="fp-narrow">${plainTitle(t("學習進度", "Progress"), link("settings", t("設定與備份", "Settings")))}
 ${diagnosis.report()}<section class="fp-panel"><h2>${t("提示與學習模式", "Support and language")}</h2>${tabs(modeLabels(t), p().mode, "support")}${action("english", t("切換全英文", "繁中"))}
 <p>${t("口說", "Speaking")} · ${path.speaking || "—"}　${t("寫作", "Writing")} · ${path.writing || "—"}　${t("（自評）", "(self-rated)")}</p></section>
 <section class="fp-panel"><h2>${t("生活物品", "Objects")} · ${mastered} / ${all.length}</h2><p class="fp-muted">${t("完成五項能力才計入。回想和造句為自評。", "Complete all five skills. Recall and sentences are self-rated.")}</p>${practices
   .map((m, i) => {
     const n = all.filter((k) => path.records[k + "~" + m]?.pass).length;
     return `<div class="fp-between"><b>${t(["聽音", "回想", "拼字", "變體", "造句"][i], m)}</b><span>${n} / ${all.length}</span></div>${meter(n, all.length)}`;
   })
   .join("")}${link("places", t("繼續探索", "Explore"))}</section>
 <section class="fp-panel"><h2>${t("主題任務", "Courses")}</h2>${topics.map((x) => `<a href="#topics/${x.id}" class="fp-task"><b>${t(x.name, x.en)}</b><small>${x.units.reduce((n, c) => n + completedSteps(path, c), 0)} / ${x.units.length * 3} ›</small></a>`).join("")}</section>
 <section class="fp-panel"><h2>${t("重組回覆", "Sentence builder")} · ${turns.filter(({ course, index }) => path.records[course.id + "~build" + index]?.pass).length} / ${turns.length}</h2>
 ${meter(turns.filter(({ course, index }) => path.records[course.id + "~build" + index]?.pass).length, turns.length)}</section>
 <section class="fp-panel"><h2>${t("歷次診斷", "Placement history")}</h2><small>${skillNames.map((x) => t(...x)).join(" / ")}</small>${path.history
   .slice()
   .reverse()
   .map(
     (row) => `<div class="fp-task">${row.day}<b>${row.levels.map((x) => x || "—").join(" / ")}</b></div>`,
   )
   .join(
     "",
   )}<h3>${t("近期作答", "Recent activity")}</h3>${daily.map(([d, a]) => `<p>${d}　${a.answers} ${t("次", "attempts")}</p>`).join("") || "—"}</section></div>`;
  }
  function toeic() {
    const route = [
      ["grammar-perfect", "現在完成式", "Present perfect"],
      ["toeic-sentences", "職場填句", "Sentence completion"],
      ["listen-work", "工作聽力", "Workplace audio"],
      ["toeic-context", "篇章填空", "Text completion"],
      ["listen-intent", "辨識意圖", "Speaker intent"],
      ["toeic-messages", "閱讀訊息", "Message comprehension"],
    ];
    return `<div class="fp-narrow">${plainTitle(t("多益備考路線", "TOEIC study path"))}<section class="fp-panel"><p>${t("循序練習文法、職場聽力和閱讀，每關答對 4 題即可通過。練習正確率不換算多益分數。", "Complete four out of five items per lesson. Practice does not predict an exam score.")}</p>${route.map(([id, zh, en], n) => `<a class="fp-task" href="#lesson/${id}"><span>${state.cleared[id] ? "✓" : n + 1}</span><b>${t(zh, en)}</b>›</a>`).join("")}</section></div>`;
  }
  function page([view, id, method, focus]) {
    if (lastView !== view) {
      world.leave();
      stories.reset();
      coach.leave();
      lastView = view;
    }
    if (["course", "build", "world", "topics", "coach"].includes(view) && id && /^[a-z0-9-]+$/.test(id)) {
      const actual =
        view === "world"
          ? getRoom(id)
          : view === "topics"
            ? topics.some((x) => x.id === id)
            : getCourse(id);
      const route = [view, id, method, focus].filter((x) => x && /^[a-z0-9-]+$/.test(x)).join("/");
      if (
        actual &&
        p().last !== route &&
        location.hash !== "#" + p().last &&
        view + "/" + id !== lastRoute
      ) {
        p().last = route;
        save();
      }
      lastRoute = view + "/" + id;
    } else lastRoute = "";
    const pages = {
      map: home,
      places: () => world.browser(id),
      world: () => world.enter(id, method, focus),
      photos: () => album.render(id || ""),
      topics: () => stories.browse(id),
      course: () => stories.lesson(id, method),
      build: () => builder.page(id, method),
      level: diagnosis.page,
      progress,
      coach: () => coach.render(id),
      toeic,
    };
    return pages[view]?.() || home();
  }
  let lastRoute = "";
  function reset() {
    world.leave();
    stories.reset();
    coach.leave();
    diagnosis.reset();
    builder.reset();
    lastRoute = "";
    lastView = "";
  }
  function navigate() {
    ++epoch;
    lastRoute = "";
    stopSpeaking();
    coach.leave();
    if (!location.hash.startsWith("#build/")) builder.reset();
    if (!location.hash.startsWith("#world/")) world.leave();
    if (!location.hash.startsWith("#course/")) stories.reset();
  }
  async function click(e) {
    if (e.target.id === "fp-photo") {
      const b = e.target.getBoundingClientRect();
      album.pointAt((100 * (e.clientX - b.x)) / b.width, (100 * (e.clientY - b.y)) / b.height);
      return;
    }
    const button = e.target.closest("[data-act]");
    if (!button) return;
    const { act, arg } = button.dataset;
    if (act === "english") {
      p().english = !p().english;
      save();
      refresh();
      return;
    }
    if (act === "routine" || act === "support") {
      if (act === "routine") p().home = arg === "1";
      else p().mode = Number(arg);
      save();
      refresh();
      return;
    }
    if (act.startsWith("test-") || act === "self-eval") return diagnosis.click(act, arg);
    if (act === "correct") return coach.send(true);
    if (act === "clear-ai") return coach.clear();
    if (lastView === "build") return builder.click(act, arg);
    if (lastView === "topics" || lastView === "course") return stories.click(act, arg);
    if (lastView === "photos") return album.click(act, arg);
    if (lastView === "world") return world.click(act, arg);
  }
  main.addEventListener("click", (e) => {
    void click(e).catch((err) => toast(err.message));
  });
  main.addEventListener("submit", (e) => {
    const form = e.target,
      kind = form.dataset.form;
    if (!kind) return;
    e.preventDefault();
    if (kind === "word-spell") world.submit(form);
    else if (kind === "story") stories.submit(form);
    else if (kind === "ai") void coach.send().catch((err) => toast(err.message));
    else void album.submit(form).catch((err) => toast(err.message));
  });
  main.addEventListener("input", (e) => {
    if (lastView === "topics") stories.filter(e.target);
    const { id, value } = e.target;
    if (id === "word-line") world.edit(value);
    if (id === "story-answer") stories.edit(value);
    if (id === "assessment-writing") {
      p().drafts.placement = value;
      save();
    }
  });
  main.addEventListener("change", (e) => {
    if (e.target.id === "room-select") go("world/" + e.target.value);
    if (e.target.id === "coach-topic") go("coach/" + e.target.value);
  });
  return { page, review, reset, navigate, t };
}
