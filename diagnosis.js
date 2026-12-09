import { skillNames, testItem, estimate } from "./data/placement.js";
import { action, plainTitle, link, recordVoice, htmlChoice, esc, meter } from "./controls.js";
import { shuffled, suggestedMode } from "./learning.js";
import { modeLabels } from "./stories.js";
export function createDiagnosis(api) {
  const { t, p, go, refresh, listen, save, day, toast } = api;
  let at = -1,
    options = [],
    heard = false;
  function page() {
    const path = p(),
      n = path.assessment.length;
    const title = plainTitle(
      t("程度診斷", "Placement check"),
      link("topics", t("先選一門課", "Explore"), "quiet"),
    );
    const intro = `<p class="fp-lede">${t("16 題，依每項表現調整後半段難度。口說和寫作可稍後自評。結果用來選課，沒有換算檢定分數。", "16 adaptive questions, plus optional self-assessment. For study guidance only.")}</p>`;
    if (n === 16) return `<section class="fp-narrow">${title}${report()}${output()}</section>`;
    const { area, row } = testItem(path.assessment);
    const [prompt, ...rest] = row;
    if (at !== n) {
      at = n;
      options = shuffled(rest.slice(0, 3));
      heard = false;
    }
    return `<section class="fp-narrow">${title}${intro}<div class="fp-panel"><div class="fp-between"><b>${t(...skillNames[area])}</b><span>${n + 1} / 16</span></div>${meter(n, 16)}
 ${area === 3 ? `<div class="fp-actions">${action("test-play", t("播放聽力", "Play audio"), "", "accent")}<small>${t("聽完再作答，無法播放可略過。", "Listen before answering or skip if unavailable.")}</small></div>` : ""}
 <h2 lang="en">${esc(prompt)}</h2>${htmlChoice(options, "test-answer")}<div class="fp-actions">${action("test-skip", t("略過這題", "Skip"), "", "quiet")}${n ? action("test-reset", t("重新開始", "Restart"), "", "quiet") : ""}</div></div></section>`;
  }
  function report() {
    const path = p(),
      result = path.history.at(-1);
    if (!result) return link("level", t("測測程度", "Find my level"), "accent");
    return `<div class="fp-panel"><h2>${t("建議教材起點", "Suggested starting levels")}</h2><small>${result.day} · ${t("參考 CEFR，未經標準化校準", "CEFR-inspired, not a certified assessment")}</small>
 <div class="fp-metrics">${result.levels.map((level, i) => `<div><small>${t(...skillNames[i])}</small><b>${level || t("未測完", "Incomplete")}</b></div>`).join("")}</div>
 <p>${t("推薦提示量", "Suggested support")} · ${modeLabels(t)[suggestedMode(path)]}</p>
 <p>${result.levels[3] === null ? t("聽力未完成，可在有聲音的環境重測。", "Retest with audio for a listening recommendation.") : result.levels[3]?.startsWith("A") ? t("先聽慢速短句，再試著關掉文字。", "Start with slower audio, then hide the text.") : t("先嘗試自己回答，卡住時再看提示。", "Try speaking first, then use a hint if needed.")}</p>
 <div class="fp-actions">${link("topics/" + path.topic, t("到推薦課程", "Choose a lesson"), "accent")}${link("track/listening", t("聽力練習", "Listen"))}${action("test-reset", t("重新測驗", "Retake"))}</div></div>`;
  }
  function output() {
    const task =
      "You will arrive fifteen minutes late. Tell your friend why, suggest a new time and ask if it works.";
    const labels = ["speaking", "writing"];
    return `<section class="fp-panel"><h2>${t("口說與寫作自評", "Speaking and writing self-check")}</h2><p lang="en">${task}</p>
 <details><summary>${t("看示範與核對重點", "Example and checklist")}</summary><p>My train is running late. Can we meet at 6:15 instead of six? Does that work for you?</p><p>${t("確認理由、時間和詢問對方是否可行三件事都有說清楚。", "Check the reason, revised time and request for confirmation.")}</p></details>
 ${labels.map((field, i) => `<h3>${i ? t("寫作", "Writing") : t("口說", "Speaking")}</h3>${i ? `<textarea id="assessment-writing" rows="3" maxlength="1200" placeholder="My reply…">${esc(p().drafts.placement || "")}</textarea>` : recordVoice(task, t("錄製 30 秒留言", "Record a 30-second message"))}<div class="fp-actions">${["solo", "guided", ""].map((v, n) => action("self-eval", [t("獨立完成", "On my own"), t("需要提示", "With help"), t("未測", "Not tested")][n], field + "-" + v, p()[field] === v ? "selected" : "")).join("")}</div>`).join("")}</section>`;
  }
  async function click(id, arg) {
    const path = p();
    if (id === "test-reset") {
      if (
        path.assessment.length > 0 &&
        path.assessment.length < 16 &&
        !confirm(t("重新開始這次測驗？", "Restart this session?"))
      )
        return;
      path.assessment = [];
      at = -1;
      save();
      go("level");
      return;
    }
    if (id === "self-eval") {
      const [field, value] = arg.split("-");
      if (field === "writing" && value && !path.drafts.placement?.trim())
        return toast(t("請先寫下回覆。", "Write a reply first."));
      if (["speaking", "writing"].includes(field)) path[field] = value;
      save();
      refresh();
      return;
    }
    if (path.assessment.length === 16) return;
    const { area, row } = testItem(path.assessment);
    if (id === "test-play") {
      const question = at;
      if ((await listen(row[4])) && at === question) heard = true;
      return;
    }
    if (id !== "test-answer" && id !== "test-skip") return;
    if (id === "test-answer" && area === 3 && !heard)
      return toast(t("請先播放聽力或略過這題。", "Play the audio first or skip."));
    path.assessment.push(id === "test-skip" ? -1 : Number(options[Number(arg)] === row[1]));
    if (path.assessment.length === 16) {
      path.history.push({ day: day(), levels: estimate(path.assessment) });
      path.history = path.history.slice(-50);
      path.mode = suggestedMode(path);
      path.last = "topics/" + path.topic;
    }
    save();
    refresh();
  }
  return {
    page,
    click,
    report,
    reset: () => {
      at = -1;
    },
  };
}
