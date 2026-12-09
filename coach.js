import { action, plainTitle, link, recordVoice, say, esc } from "./controls.js";
import { courses } from "./data/stories.js";

// Use an on-device model only. Never send learner writing, pictures or recordings to a server.
async function promptLocal(prompt, signal, blob = null) {
  const Model = globalThis.LanguageModel;
  if (!Model?.availability) throw Error("Local AI is not available in this browser.");
  const options = {
    expectedInputs: [{ type: "text", languages: ["en"] }, ...(blob ? [{ type: "audio" }] : [])],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
  };
  const status = await Model.availability(options);
  if (status === "unavailable") throw Error("This device does not support this input.");
  if (
    status !== "available" &&
    !confirm("The browser needs a model download, which may use several GB. Download it now?")
  )
    return "";
  const session = await Model.create({ ...options, signal });
  try {
    if (!blob) return await session.prompt(prompt, { signal });
    const audio = new AudioContext();
    try {
      const buffer = await audio.decodeAudioData(await blob.arrayBuffer());
      return await session.prompt(
        [
          {
            role: "user",
            content: [
              { type: "text", value: prompt },
              { type: "audio", value: buffer },
            ],
          },
        ],
        { signal },
      );
    } finally {
      await audio.close();
    }
  } finally {
    session.destroy();
  }
}
export function addVoiceFeedback(node, sample) {
  const button = document.createElement("button");
  button.textContent = "AI 口說回饋 · On device";
  const result = document.createElement("p");
  result.setAttribute("role", "status");
  node.after(button, result);
  const abort = new AbortController();
  button.onclick = async () => {
    const src = node.querySelector("audio")?.src;
    if (!src?.startsWith("blob:")) {
      result.textContent = "請先錄音 · Record your answer first.";
      return;
    }
    button.disabled = true;
    result.textContent = "Listening…";
    try {
      const audio = await (await fetch(src)).blob();
      const prompt =
        "You are an English tutor. Briefly transcribe the recording, give one concrete improvement to clarity or wording and a natural alternative. Do not invent what you cannot hear, grade an accent or assign scores. Reference task: " +
        sample;
      result.textContent = await promptLocal(prompt, abort.signal, audio);
    } catch {
      result.textContent =
        "此裝置無法使用語音模型。可自行回聽比對。 / Audio AI unavailable. Play back your answer to compare.";
    } finally {
      button.disabled = false;
    }
  };
  return () => abort.abort();
}
export function createCoach(api) {
  const { t, refresh } = api;
  let id = "",
    messages = [],
    pending = false,
    input = "",
    controller = null,
    error = "";
  function render(courseId) {
    const c = courses.find((c) => c.id === courseId) || courses[0];
    if (c.id !== id) {
      leave();
      id = c.id;
      messages = [];
      input = "";
      error = "";
    }
    return `<div class="fp-narrow">${plainTitle(t("AI 英文陪練", "AI conversation"), link("course/" + c.id, t("回課程", "Lesson")))}
 <div class="fp-panel"><label>${t("練習情境", "Scenario")}<select id="coach-topic">${courses.map((x) => `<option value="${x.id}" ${x === c ? "selected" : ""}>${t(x.name, x.en)}</option>`).join("")}</select></label>
 <p class="fp-muted">${t("使用瀏覽器內建模型，首次可能要下載。內容不送到網站伺服器，AI 回覆可能出錯。", "Uses your browser’s on-device model. A download may be required. Responses can contain mistakes.")}</p>
 <div class="fp-chat"><div class="fp-bubble"><b>${c.speaker}</b><p>${esc(c.steps[0].ask)}</p></div>
 ${messages.map(([question, answer]) => `<div class="fp-bubble mine">${esc(question)}</div><div class="fp-bubble">${esc(answer)} ${say(answer, t("播放", "Listen"))}</div>`).join("")}</div>
 <form data-form="ai"><textarea id="coach-input" name="text" rows="3" maxlength="1200" placeholder="Your message…" required>${esc(input)}</textarea><div class="fp-actions"><button class="fp-btn accent" ${pending ? "disabled" : ""}>${pending ? "…" : t("送出對話", "Send")}</button>${action("correct", t("批改寫作", "Review writing"), "", "", pending ? "disabled" : "")}${recordVoice(c.steps[0].ask, t("錄音與口說回饋", "Voice feedback"))}${action("clear-ai", t("清除", "Clear"))}</div></form>
 <p class="fp-warn" role="status">${esc(error)}</p>${!globalThis.LanguageModel?.availability || error ? `<div class="fp-help">${t("此裝置目前無法載入 AI 時，可在課程中用分支對話、錄音與範例練習。", "If local AI is unavailable, use guided dialogue, recording and examples in the lesson.")} ${link("course/" + id, t("情境對話", "Guided practice"))}</div>` : ""}</div></div>`;
  }
  function leave() {
    controller?.abort();
    controller = null;
    pending = false;
  }
  async function send(correct = false) {
    const field = document.querySelector("#coach-input");
    if (!field || pending || !field.reportValidity()) return;
    input = field.value.trim();
    if (!input) return;
    const text = input,
      course = courses.find((x) => x.id === id);
    const task = correct
      ? "Review the text below in English. Show one corrected version and explain up to three changes. Keep the intended meaning."
      : "Respond as " +
        course.speaker +
        " in this scenario: " +
        course.en +
        ". Keep the conversation going in two sentences. Then give one brief English tip.";
    const prompt =
      task +
      "\nInitial situation: " +
      course.steps[0].ask +
      "\nRecent dialogue: " +
      JSON.stringify(messages.slice(-3)) +
      "\nLearner message: " +
      text;
    error = "";
    pending = true;
    controller = new AbortController();
    const active = controller;
    refresh();
    try {
      const answer = await promptLocal(prompt, active.signal);
      if (answer && !active.signal.aborted) {
        messages.push([text, answer]);
        input = "";
      }
    } catch {
      if (!active.signal.aborted)
        error = t("無法使用裝置 AI，文字仍保留。", "Local AI is unavailable. Your text is still here.");
    } finally {
      if (controller === active) {
        pending = false;
        refresh();
        document.querySelector("#coach-input")?.scrollIntoView({ block: "nearest" });
      }
    }
  }
  return {
    render,
    leave,
    send,
    clear() {
      leave();
      messages = [];
      input = "";
      error = "";
      refresh();
    },
  };
}
