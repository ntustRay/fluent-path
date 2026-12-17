import { esc, link, action, say, recordVoice } from "./controls.js";
import { courses } from "./data/catalog.js";
import { shuffled } from "./learning.js";

export function tokenize(reply) {
  return reply.split(/\s+/);
}
export function createBuilder({ t, mark, refresh, listen }) {
  let current, index, tokens, pool, picked, wrong, assisted, done;
  function reset() {
    current = null;
  }
  function start(course, n) {
    current = course;
    index = n;
    tokens = tokenize(current.steps[index].reply);
    pool = shuffled(tokens.map((_, i) => i));
    if (pool.every((v, i) => tokens[v] === tokens[i])) pool.push(pool.shift());
    picked = [];
    wrong = false;
    assisted = false;
    done = false;
  }
  function page(id, n) {
    const course = courses.find((c) => c.id === id) || courses[0];
    const pos = ["0", "1", "2"].includes(n) ? Number(n) : 0;
    if (course !== current || pos !== index) start(course, pos);
    const step = current.steps[index];
    const words = (ids, chosen) =>
      ids
        .map((i) =>
          action(
            chosen ? "unpick" : "pick",
            tokens[i],
            i,
            "word-tile",
            !chosen && picked.includes(i) ? "disabled" : "",
          ),
        )
        .join("");
    const next = index < 2 ? current : courses[(courses.indexOf(current) + 1) % courses.length];
    return `<section class="fp-narrow assemble">
      <div class="fp-between">${link("course/" + id + "/" + index, t("‹ 回對話", "‹ Conversation"), "quiet")}<small>${current.level} · ${index + 1} / 3</small></div>
      <h1>${t("重組回覆", "Build a reply")}</h1>
      <div class="fp-dialog"><span>${esc(current.speaker)}</span><p lang="en">${esc(step.ask)}</p>${say(step.ask, t("聽問題", "Listen"))}</div>
      <div class="fp-panel">
        ${
          done
            ? `<h2>${t("組句正確", "You got it!")}</h2><p lang="en" class="fp-sample">${esc(step.reply)}</p>
        <div class="fp-actions">${say(step.reply, t("播放回覆", "Listen"))}${recordVoice(step.reply, t("錄音跟讀", "Shadow"))}</div>
        <div class="fp-actions">${link("build/" + next.id + "/" + ((index + 1) % 3), t("下一句", "Next sentence"), "accent")}${action("rebuild", t("重練", "Try again"))}</div>`
            : `<h2>${t(step.goal, "Put the words in order")}</h2>
        <p class="fp-muted">${t("點選單字組成範例句。再點一次可移回下方。", "Tap a word to add it. Tap it again to put it back.")}</p>
        <div class="picked" lang="en">${words(picked, true) || "<span>…</span>"}</div>
        <div class="word-bank" lang="en">${words(pool, false)}</div>
        <div role="status">${wrong ? `<p class="fp-repair">${t("和範例的語序不同。試著從這裡接下去", "Try continuing from here")}<br><b lang="en">${esc(tokens.slice(0, picked.findIndex((v, i) => tokens[v] !== tokens[i]) + 2).join(" "))} …</b></p>` : ""}</div>
        <div class="fp-actions">${action("check", t("核對答案", "Check"), "", "accent", picked.length === tokens.length ? "" : "disabled")}${action("hint-audio", t("聽範例", "Hear a hint"))}${action("clear", t("清空", "Clear"), "", "quiet")}</div>`
        }
      </div></section>`;
  }
  async function click(act, arg) {
    if (!current) return;
    const i = Number(arg);
    if (act === "rebuild") start(current, index);
    if (done) return;
    if (act === "hint-audio") {
      assisted = true;
      await listen(current.steps[index].reply);
      return;
    }
    wrong = false;
    if (act === "pick" && pool.includes(i) && !picked.includes(i)) picked.push(i);
    if (act === "unpick") picked = picked.filter((v) => v !== i);
    if (act === "clear") picked = [];
    if (act === "check" && picked.length === tokens.length) {
      done = picked.every((v, j) => tokens[v] === tokens[j]);
      wrong = !done;
      mark(current.id + "~build" + index, done, current.id, assisted);
      if (wrong) assisted = true;
    }
    refresh();
  }
  return { page, click, reset };
}
