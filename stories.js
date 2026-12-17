import {
  action,
  esc,
  plainTitle,
  link,
  recordVoice,
  say,
  tabs,
  htmlChoice,
  meter,
  symbol,
} from "./controls.js";
import { topics, courses, alternatives, matches } from "./data/catalog.js";
import { shuffled } from "./learning.js";
import { rooms } from "./data/places.js";
const artwork = ["cup", "note", "case", "net", "chart", "laptop", "keyboard", "headset"];
const topicImage = (n) => symbol(rooms.flatMap((x) => x.items).find((w) => w.id === artwork[n]).art);
export const getCourse = (id) => courses.find((c) => c.id === id);
export const topicOf = (id) => topics.find((t) => t.units.some((c) => c.id === id));
export const stageKey = (course, n) => course.id + "~" + n;
export const completedSteps = (path, course) =>
  course.steps.filter((_, i) => path.records[stageKey(course, i)]?.pass).length;
export const modeLabels = (t) => [t("引導", "Guided"), t("標準", "Standard"), t("挑戰", "Challenge")];
export function createStories(api) {
  const { p, t, save, go, refresh, listen, mark, note, toast } = api;
  let course,
    index,
    key = "",
    order = [],
    answer = "",
    mistake = "",
    revealed = false,
    help = false,
    passed = null,
    chosen = false,
    writing = false;
  let search = "",
    band = "",
    unfinished = false,
    activeTopic;
  function results() {
    const found = (search.trim() || band ? courses : activeTopic.units).filter(
      (c) => matches(c, search, band) && (!unfinished || completedSteps(p(), c) < c.steps.length),
    );
    return `<div class="fp-title"><h2>${search.trim() || band ? t("跨主題搜尋", "All topics") : t(activeTopic.name, activeTopic.en)} <small>${found.length} ${t("門課", "courses")}</small></h2>
      <small>${t("程度標示僅供選課參考。", "Levels are approximate.")}</small></div>
      ${
        found.length
          ? `<div class="fp-course-list">${found
              .map((c) => {
                const done = completedSteps(p(), c);
                const next = c.steps.findIndex((_, j) => !p().records[stageKey(c, j)]?.pass);
                const topic = topicOf(c.id);
                return `<a class="fp-panel" href="#course/${c.id}/${Math.max(0, next)}">
          <div class="fp-between"><small><strong class="fp-band">${c.level}</strong> ${t(topic.name, topic.en)}</small><b>${done === 3 ? "✓ " : ""}${done} / 3</b></div>
          <h2>${t(c.name, c.en)}</h2><p lang="en">“${esc(c.steps[0].ask)}”</p>
          ${meter(done, 3)}<small>${t(c.steps.map((s) => s.goal).join(" → "), c.speaker + " · " + c.en)}</small></a>`;
              })
              .join("")}</div>`
          : `<p class="fp-panel">${t("沒有符合的課程，試著清除篩選。", "No matching courses. Try clearing your filters.")}</p>`
      }`;
  }
  function filter(field) {
    if (field.id === "fp-search") search = field.value;
    else if (field.id === "fp-band") band = field.value;
    else if (field.id === "fp-unfinished") unfinished = field.checked;
    else return;
    document.getElementById("fp-results").innerHTML = results();
  }
  function browse(id) {
    const selected = topics.find((x) => x.id === id) || topics.find((x) => x.id === p().topic) || topics[0];
    if (activeTopic !== selected) {
      activeTopic = selected;
      search = band = "";
      unfinished = false;
    }
    if (selected.id !== p().topic) {
      p().topic = selected.id;
      save();
    }
    return `${plainTitle(t("主題課程", "Topic courses"), link("level", t("程度診斷", "Placement test")))}
 <p class="fp-lede">${t("每門課有三段對話。可以直接開口、寫下回答，或先練習重組句子。", "Each course has three turns. Speak, write, or build a reply one word at a time.")}</p>
 <div class="fp-topics">${topics.map((x, n) => `<a class="${x === selected ? "current" : ""}" href="#topics/${x.id}">${topicImage(n)}${t(x.name, x.en)}</a>`).join("")}</div>
 <div class="course-tools"><input id="fp-search" type="search" value="${esc(search)}" aria-label="${t("搜尋所有課程", "Search courses")}" placeholder="${t("搜尋全部課程，例如轉乘、延遲、cache", "Search all courses, e.g. train, cache")}">
 <select id="fp-band" aria-label="${t("程度", "Level")}">${["", "A1", "A2", "B1", "B2"].map((v) => `<option value="${v}" ${v === band ? "selected" : ""}>${v || t("全部程度", "All levels")}</option>`).join("")}</select>
 <label><input type="checkbox" id="fp-unfinished" ${unfinished ? "checked" : ""}> ${t("未完成", "Unfinished")}</label>
 ${action("clear-filters", t("清除篩選", "Reset"), "", "quiet")}</div>
 <section id="fp-results" aria-live="polite">${results()}</section>`;
  }
  function reset() {
    key = "";
    mistake = "";
    shownReset();
  }
  function shownReset() {
    revealed = false;
    help = false;
    passed = null;
    chosen = false;
    writing = false;
  }
  function lesson(id, n) {
    course = getCourse(id);
    if (!course) return browse();
    index = [0, 1, 2].includes(Number(n)) ? Number(n) : 0;
    const currentKey = stageKey(course, index);
    const topic = topicOf(id);
    const step = course.steps[index];
    if (key !== currentKey) {
      reset();
      key = currentKey;
      answer = p().drafts[key] || "";
      order = shuffled([step.reply, ...alternatives(course, index)]);
      p().topic = topic.id;
      save();
    }
    const path = p(),
      level = path.mode,
      menu = `<div class="fp-between">${link("topics/" + topic.id, "‹ " + t(topic.name, topic.en), "quiet")}${tabs(modeLabels(t), level, "difficulty")}</div>`;
    const stages = `<div class="fp-steps">${course.steps.map((s, i) => link("course/" + id + "/" + i, (path.records[stageKey(course, i)]?.pass ? "✓ " : "") + (i + 1) + " " + t(s.goal, ["Start", "Follow up", "Wrap up"][i]), index === i ? "selected" : "")).join("")}</div>`;
    const line = `<div class="fp-dialog"><span>${course.speaker}</span><p lang="en">${esc(step.ask)}</p><div class="fp-actions">${action("hear-story", t("聽對話", "Listen"))}${action("slow-story", t("慢速", "Slow"))}${recordVoice(step.ask, t("錄下回答", "Record a reply"))}</div></div>`;
    const previous = index
      ? `<details><summary>${t("前一段對話", "Previous turn")}</summary><p>${esc(course.steps[index - 1].ask)}</p><p>${esc(path.drafts[stageKey(course, index - 1)] || course.steps[index - 1].reply)}</p></details>`
      : "";
    let panel = "";
    if (passed !== null) {
      const done = completedSteps(path, course),
        next =
          index < 2
            ? link("course/" + id + "/" + (index + 1), t("下一段", "Next turn"), "accent")
            : link("topics/" + topic.id, t("選下一課", "Choose a lesson"), "accent");
      panel = `<div class="fp-help"><h2>${passed ? t("已完成這段對話", "Turn complete") : t("已排入複習", "Added to review")}</h2><p>${done} / 3 · ${t("完成進度", "Completed turns")}</p>${meter(done, 3)}</div>
 <div class="fp-actions">${next}${action("retry-story", t("再試一次", "Retry"))}${link("coach/" + id, t("AI 接續練習", "AI practice"))}</div>
 ${index === 2 ? transfer(id) : ""}`;
    } else if (revealed) {
      panel = `<h3>${t("你的回覆", "Your reply")}</h3><p class="fp-sample">${esc(answer || t("口說自評", "Spoken reply"))}</p>
 <div class="fp-help"><strong>${t("一種自然的說法", "One possible reply")}</strong><p lang="en">${esc(step.reply)}</p><div class="fp-actions">${say(step.reply, t("聽範例", "Listen"))}${recordVoice(step.reply, t("跟讀", "Shadow"))}${action("story-note", t("收進筆記", "Save note"))}</div></div>
 <p>${t("核對語意、關鍵資訊和語氣，不必逐字相同。", "Check meaning, key details and tone. Your wording can differ.")}</p>
 <div class="fp-actions">${action("rate-story", t("有表達清楚", "Meaning clear"), 1, "accent")}${action("rate-story", t("還要練習", "Needs practice"), 0)}${action("rewrite", t("修改回答", "Edit"))}</div>`;
    } else {
      const showOptions = !chosen && !writing && level < 2;
      const hint =
        step.reply
          .split(" ")
          .slice(0, Math.max(1, Math.min(5, Math.floor(step.reply.split(" ").length / 2))))
          .join(" ") + "…";
      const hintBar =
        help || level === 0
          ? `<div class="fp-help">${t("開頭可以用", "Try starting with")} <strong>${esc(hint)}</strong></div>`
          : action("story-hint", t("需要提示", "Hint"), "", "quiet");
      panel = `${mistake ? `<div class="fp-repair"><b>${course.speaker}</b><p>${esc(mistake)}</p></div>` : ""}${
        showOptions
          ? `<h3>${t("怎麼回應比較合適？", "What would you say?")}</h3>${htmlChoice(order, "pick-story")}${action("open-writing", t("直接自己回答", "Write my own answer"), "", "quiet")}`
          : `${chosen ? `<p class="fp-good">${t("你選對了。換你用自己的話說一次。", "That works. Now try it in your own words.")}</p>` : ""}${hintBar}
 <form data-form="story"><textarea maxlength="1200" id="story-answer" name="reply" rows="3" placeholder="Your reply…" required>${esc(answer)}</textarea><div class="fp-actions"><button class="fp-btn accent">${t("對照範例", "Compare")}</button>${action("oral-reply", t("已口頭回答，自評", "Self-rate a spoken reply"))}</div></form>`
      }`;
    }
    return `<section class="fp-narrow">${menu}${plainTitle(t(course.name, course.en))}${stages}${previous}${line}<div class="fp-panel">${panel}
    <div class="fp-actions">${link("build/" + id + "/" + index, t("重組回覆", "Build a reply"))}
    ${course.tip ? `<details class="turn-tip"><summary>${t("用法提示", "Key phrase")}</summary><b lang="en">${esc(course.term)}</b><p>${t(esc(course.tip), esc(course.steps.find((s) => s.reply.toLowerCase().includes(course.term.toLowerCase()))?.reply || course.en))}</p></details>` : ""}</div></div><div class="fp-actions">${link("coach/" + id, t("AI 對話與寫作回饋", "AI conversation and writing"))}${link("notes", t("筆記", "Notes"))}</div></section>`;
  }
  function transfer(id) {
    const pairs = {
      "gaming-1": "social-2",
      "social-2": "business-2",
      "business-2": "ai-1",
      "ai-1": "engineering-1",
      "daily-1": "travel-2",
    };
    const alt = getCourse(pairs[id]) || courses[(courses.indexOf(course) + 5) % courses.length];
    return `<div class="fp-help"><b>${t("換個情境再說一次", "Transfer challenge")}</b><p>${esc(alt.steps[0].ask)}</p>${link("course/" + alt.id + "/0", t(alt.name, alt.en))}</div>`;
  }
  function edit(value) {
    if (!key) return;
    answer = value;
    p().drafts[key] = value;
    save();
  }
  async function click(id, arg) {
    if (id === "clear-filters") {
      search = band = "";
      unfinished = false;
      refresh();
      return;
    }
    const step = course.steps[index];
    if (id === "difficulty") {
      p().mode = Number(arg);
      save();
      refresh();
      return;
    }
    if (id === "pick-story") {
      const pick = order[Number(arg)];

      if (pick === step.reply) {
        chosen = true;
        mistake = "";
      } else {
        mark(key, false, course.id);
        help = true;
        const repair = alternatives(course, index).indexOf(pick);
        mistake =
          course.id === "gaming-1" && index === 0
            ? [
                "I’m at the stone bridge by the mill. I don’t see you. Which bridge are you at?",
                "I meant the stone bridge by the mill. Should I wait for you there?",
              ][repair]
            : [`Could we come back to this? ${step.ask}`, `I’m not sure I understand. ${step.ask}`][repair];
      }
    }
    if (id === "open-writing") writing = true;
    if (id === "story-hint") help = true;
    if (id === "oral-reply") {
      answer = "";
      revealed = true;
    }
    if (id === "rewrite") {
      revealed = false;
      writing = true;
    }
    if (id === "story-note") {
      note("course:" + key, course.en, answer + "\n" + step.reply);
      return;
    }
    if (id === "rate-story" && passed === null && revealed) {
      passed = arg === "1";
      mark(key, passed, course.id, help || chosen || p().mode === 0);
      if (passed && index < 2) p().last = "course/" + course.id + "/" + (index + 1);
      if (passed && index === 2 && completedSteps(p(), course) === 3)
        p().last = "topics/" + topicOf(course.id).id;
      save();
    }
    if (id === "retry-story") reset();
    if (id === "hear-story" || id === "slow-story") {
      await listen(step.ask, id === "slow-story" || p().mode === 0);
      return;
    }
    refresh();
  }
  function submit(form) {
    const value = form.elements.reply.value.trim();
    if (!/[a-z]/i.test(value)) return toast(t("請寫下英文回覆。", "Write a reply in English."));
    edit(value);
    revealed = true;
    refresh();
  }
  return { browse, filter, lesson, click, submit, edit, reset };
}
