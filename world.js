import { interiors } from "./data/interiors.js";
import { rooms, groups, getRoom, parents, inside } from "./data/places.js";
import { coords, drawRoom } from "./room-art.js";
import { esc, action, link, symbol, recordVoice, say, meter, tabs, plainTitle } from "./controls.js";
import { practices, accepts, shuffled } from "./learning.js";
import { stepsFor } from "./missions.js";
const methods = ["explore", ...practices, "mission"];
const titlePairs = [
  ["探索", "Explore"],
  ["聽音", "Listen"],
  ["回想", "Recall"],
  ["拼字", "Spell"],
  ["變體", "Variation"],
  ["造句", "Sentence"],
  ["任務", "Mission"],
];
const focusName = (room, item, v) => (item.forms && room.id === "school" ? item.forms[v][0] : item.words[0]);
const term = (r, i) => r.items[i]?.words[0] || "";
export function art(room, variant = 0) {
  if (room.scene != null) return drawRoom(room.scene, variant);
  return `<div class="fp-shelfpic">${room.items
    .slice(0, 3)
    .map((w) => symbol(w.art))
    .join("")}</div>`;
}
export function categoryIndex(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 && n < groups.length ? n : 0;
}
export function relatedRoom(place, wordId) {
  const alias = wordId;
  const found = rooms.find((r) => r.id !== place && r.items.some((x) => x.id === alias));
  return found ? { room: found.id, word: alias } : { room: place, word: wordId };
}
export function createWorld(api) {
  const { t, p, go, mark, refresh, listen, save, note } = api;
  let base,
    mode,
    order = [],
    cursor,
    v,
    miss,
    shown,
    passed,
    wrong,
    found,
    score,
    guess,
    heard,
    layout = [],
    activeKey,
    mission;
  const count = (r) =>
    r.items.reduce((n, w) => n + practices.filter((s) => p().records[w.id + "~" + s]?.pass).length, 0);
  function browser(category) {
    const g = categoryIndex(category),
      list = rooms.filter((x) => x.group === g);
    return `${plainTitle(t("生活環境", "Everyday places"), link("photos", t("我的環境", "My photos"), "accent"))}
 <div class="fp-lede">${t("選一個熟悉的地方。先點物品聽英文，再試著不看提示完成任務。", "Start somewhere familiar. Explore the objects, then follow the instructions without hints.")}</div>
 <div class="fp-category">${groups.map((x, i) => link("places/" + i, t(...x), i === g ? "selected" : "")).join("")}</div>
 <div class="fp-places">${list.map((r) => `<a href="#world/${r.id}" class="fp-place"><div class="fp-thumb">${art(r)}</div><div class="fp-place-info"><b>${t(r.name, r.en)}</b><small>${t(r.en, r.items.length + " objects")}</small></div>${meter(count(r), r.items.length * 5)}</a>`).join("")}</div>
 <p class="fp-muted">${t("進度依每件物品的聽音、回想、拼字、變體與造句紀錄計算。相同物品跨場景共享紀錄。", "Five skills per object. Shared objects carry progress across places.")}</p>`;
  }
  function resetTurn() {
    miss = -1;
    wrong = false;
    shown = false;
    passed = false;
    found = false;
    heard = false;
    guess = "";
    layout = shuffled([0, 1, 2, 3, 4, 5]);
  }
  function start(r, m = "explore", target = "", variant = 0) {
    base = r;
    mode = methods.includes(m) ? m : "explore";
    v = variant;
    cursor = 0;
    score = 0;
    mission = stepsFor(r);
    const choices = base.items.map((_, i) => i);
    const n = base.items.findIndex((x) => x.id === target);
    order =
      mode === "mission"
        ? mission.map((x) => x.index)
        : n !== -1
          ? [n]
          : mode === "explore"
            ? choices
            : shuffled(choices);
    if (mode === "variation") v = 1;
    resetTurn();
  }
  function context() {
    const room = mode === "mission" && cursor < order.length ? getRoom(mission[cursor].room) : base;
    const target = order[cursor] ?? 0,
      item = room.items[target];
    return { room, target, item, name: focusName(room, item, v) };
  }
  function enter(id, requested, focus) {
    const r = getRoom(id);
    if (!r) return browser(0);
    const key = [
      r.id,
      methods.includes(requested) ? requested : "explore",
      r.items.some((w) => w.id === focus) ? focus : "",
    ].join("/");
    if (activeKey !== key) {
      activeKey = key;
      start(r, requested, focus);
      const saved = p().round;
      const sameOrder =
        saved?.order.length === order.length &&
        saved.order.every((n, i) =>
          mode === "mission" || mode === "explore" ? order[i] === n : order.includes(n),
        ) &&
        new Set(saved.order).size === order.length;
      if (saved?.key === key && sameOrder) {
        order = saved.order;
        cursor = saved.cursor;
        score = saved.score;
        v = saved.v;
        wrong = saved.wrong;
        shown = saved.help;
      }
    }
    const pos = cursor + Number(found);
    p().round =
      pos < order.length
        ? { key, order, cursor: pos, score, v, wrong: !found && wrong, help: !found && shown }
        : null;
    save();
    return renderWorld();
  }
  function renderWorld() {
    const { room, target, item, name } = context();
    const explore = mode === "explore",
      finished = cursor >= order.length;
    const match = ["listen", "variation", "mission"].includes(mode);
    const active = !finished && (explore || !match || found || (shown && mode === "mission"));
    const isPhoto = room.scene == null;

    const clickable = !finished && (explore || (match && !found));
    const buttons = room.items
      .map((w, i) => {
        const label = explore ? t(w.zh, w.words[0]) : t("物件 ", "Object ") + (i + 1);
        const hit = i === target && active;
        const attr = `data-act="pin" data-arg="${i}" aria-label="${esc(label)}" aria-pressed="${hit}" ${clickable ? "" : "disabled"}`;
        const cls = i === miss ? "miss" : hit && found ? "hit" : "";
        if (isPhoto)
          return `<button type="button" class="fp-object ${cls}" ${attr} style="order:${explore && !v ? i : layout[i]}">${symbol(w.art, "", v === 1)}<b>${i + 1}</b></button>`;
        const [x, y] = coords(room.scene, v)[i],
          flip = v && room.scene !== 6;
        return `<button type="button" class="fp-pin ${cls}" ${attr} style="left:${(flip ? 800 - x : x) / 8}%;top:${y / 4.6}%"><b>${i + 1}</b></button>`;
      })
      .join("");
    const board = isPhoto
      ? `<div class="fp-shelf ${v ? "alternate" : ""}">${buttons}</div>`
      : `<div class="fp-drawing ${v && room.scene !== 6 ? "reflect" : ""}">${art(room, v)}${buttons}</div>`;
    const groupRooms = rooms.filter((r) => r.group === base.group);
    const menu = `<div class="fp-breadcrumb">${link("places/" + base.group, "‹ " + t(...groups[base.group]), "quiet")}<select id="room-select" aria-label="${t("切換場景", "Change place")}">${groupRooms.map((r) => `<option value="${r.id}" ${r === base ? "selected" : ""}>${t(r.name, r.en)}</option>`).join("")}</select>${link("photos", t("我的環境", "My photos"), "quiet")}</div>`;
    let prompt = "",
      aside = "";
    const bar = `<div class="fp-between"><b>${t(...titlePairs[methods.indexOf(mode)])}</b><span>${Math.min(order.length, cursor + 1)} / ${order.length}</span></div>${meter(cursor + (found ? 1 : 0), order.length)}`;
    const move = action(
      "world-next",
      cursor + 1 === order.length ? t("看結果", "Results") : t("下一題", "Next"),
      "",
      "accent",
    );
    if (finished) {
      aside = `<h2>${t("完成這一輪", "Round complete")}</h2><p class="fp-big">${score} / ${order.length}</p><p>${t("第一次就能獨立完成的項目。回想與造句採自評。", "First tries without help. Recall and sentences use self-assessment.")}</p><div class="fp-actions">${action("world-again", t("換配置再練", "Try another layout"), "", "accent")}${link("progress", t("看進度", "Progress"))}</div>`;
    } else if (explore) {
      aside = wordCard(room, item, name, target, true);
    } else {
      const example = `<p class="fp-sample" lang="en">${esc(item.line)}</p>${say(item.line, t("聽例句", "Play example"))}`;
      const hasAudio = mode === "listen";
      const variant = variantTerm(item, v);
      if (mode === "mission") prompt = mission[cursor].line;
      if (mode === "variation")
        prompt = t("找出同類或相關物品", "Find the matching family") + " · " + variant;
      if (hasAudio) prompt = shown ? name : t("聽單字，點選圖裡的物品。", "Listen and select the object.");
      if (mode === "spell") prompt = t("拼出標記物品的英文。", "Spell the highlighted object.");
      if (mode === "recall")
        prompt = t("不用看答案，說出標記物品的英文。", "Name the marked object out loud.");
      if (mode === "sentence")
        prompt = t("用這個字說出或寫下一句話。", "Say or write a sentence using this word.") + " · " + name;
      let controls = "";
      if (found) {
        controls = `<p class="fp-good">${passed ? t("完成了", "Complete") : mode === "listen" && !heard ? t("文字練習，不計聽力", "Reading only · no listening score") : t("已加入複習", "Saved for review")}</p><h2>${esc(name)}</h2><p>${t(item.zh, "")}</p>${example}<div class="fp-actions">${move}</div>`;
      } else if (match) {
        controls = `<div class="fp-actions">${action("play-world", hasAudio ? t("播放單字", "Play word") : t("聽指令", "Listen"), "", "accent")}${shown ? "" : action("world-help", t("提示", "Hint"))}</div>${shown ? `<p class="fp-help">${esc(name)} · ${t(item.zh, "#" + (target + 1))}</p>` : ""}${wrong ? `<p class="fp-warn">${t("再試一次。你剛剛選了", "Try again. You chose")} ${esc(term(room, miss))}.</p>` : ""}`;
      } else if (mode === "spell") {
        controls = `<form data-form="word-spell"><input id="fp-word" name="word" maxlength="100" spellcheck="false" autocapitalize="none" autocomplete="off" aria-label="English" placeholder="Type in English" value="${esc(guess)}" required><div class="fp-actions"><button class="fp-btn accent">${t("核對拼字", "Check")}</button>${action("world-skip", t("看答案", "Reveal"))}</div></form>${wrong ? `<p class="fp-warn">${t("未對上收錄的說法，請再試一次。", "No match in this word list. Try again.")}</p>` : ""}`;
      } else {
        controls = `${mode === "sentence" ? `<textarea id="word-line" rows="3" placeholder="My sentence…" maxlength="500">${esc(guess)}</textarea>` : ""}<div class="fp-actions">${recordVoice(mode === "recall" ? t("請說出物件名稱，再回聽自己的錄音。", "Name the object, then listen back.") : name, t("錄音回聽", "Record"))}${shown ? "" : action("world-check", t("核對答案", "Compare"), "", "accent")}</div>${shown ? `<h2>${esc(name)}</h2>${example}<p>${t("自評剛才的回答", "Rate your own attempt")}</p><div class="fp-actions">${action("world-rate", t("能獨立完成", "On my own"), 1, "accent")}${action("world-rate", t("還要練習", "Try later"), 0)}</div>` : ""}`;
      }
      aside = bar + `<h2 class="fp-prompt">${esc(prompt)}</h2>${controls}`;
    }
    const childList = (inside[room.id] || []).filter((id) => id !== item.opens).map(getRoom);
    const deep = explore
      ? `<div class="fp-actions">${parents[room.id] ? link("world/" + parents[room.id], "‹ " + t("回上一層", "Go up")) : ""}${childList.map((r) => link("world/" + r.id, t("打開", "Open ") + t(r.name, r.en))).join("")}</div>`
      : "";
    const details =
      explore && room.detail
        ? `<details class="fp-panel fp-extra"><summary>${t("再看細節", "More objects")} · ${room.detail.length}</summary><div class="fp-terms">${room.detail.map(([zh, en]) => say(en.split(" / ")[0], t(zh + " · ", "") + en)).join("")}</div></details>`
        : "";
    return `${menu}<div class="fp-title"><h1>${t(room.name, room.en)} <small>${t(room.en, "")}</small></h1>${action("layout", t("換配置", "Switch layout") + " " + (v ? "B" : "A"))}</div>
 ${tabs(
   titlePairs.map((x) => t(...x)),
   methods.indexOf(mode),
   "world-mode",
 )}
 <div class="fp-split"><div class="fp-wall">${board}<div class="fp-caption">${explore ? t("點選物品，聽英文、比較不同說法。", "Select an object to hear and compare names.") : esc(prompt)}${deep}</div></div><section class="fp-panel fp-card" aria-live="polite">${aside}</section></div>${details}`;
  }
  function variantTerm(item, index) {
    return (
      item.forms?.[index][0] ||
      item.variants
        .split(/、| · /)
        [index].replace(/[\u3400-\u9fff].*$/u, "")
        .trim()
    );
  }
  function wordCard(room, item, name, target) {
    const forms = item.forms?.[v],
      sub = getRoom(item.opens);
    const more = item.words.filter((x) => x !== name);
    return `<div class="fp-between"><span class="fp-tag">${target + 1} / ${room.items.length}</span>${say(name, t("聽發音", "Listen"))}</div>
 <h2 class="fp-word">${esc(name)}</h2><p>${t(item.zh, "")} ${more.length ? " · " + esc(more.join(" / ")) : ""}</p>
 ${forms ? `<p class="fp-help">${esc(forms[0])} ${t(forms[1], "")}</p>` : ""}
 ${sub ? link("world/" + sub.id, t("探索", "Explore ") + t(sub.name, sub.en), "accent") : ""}
 <h3>${t("變體與相關說法", "Types and related words")}</h3>
 <div class="fp-actions">${item.variants
   .split(/、| · /)
   .map((k) => {
     const en = k.replace(/[\u3400-\u9fff].*$/u, "").trim();
     return say(en, t(k, en));
   })
   .join("")}</div>
 ${item.tip ? `<p class="fp-muted">${t(esc(item.tip), "")}</p>` : ""}
 <p class="fp-sample" lang="en">${esc(item.line)}</p>${item.trans ? `<p>${t(item.trans, "")}</p>` : ""}
 <div class="fp-actions">${say(item.line, t("聽例句", "Listen"))}${recordVoice(item.line, t("跟讀", "Record"))}${action("word-note", t("做筆記", "Note"))}</div>
 <div class="fp-abilities">${practices.map((s, i) => action("focus-skill", (p().records[item.id + "~" + s]?.pass ? "✓ " : "") + t(...titlePairs[i + 1]), s)).join("")}</div>`;
  }
  function finish(ok) {
    if (found || cursor >= order.length) return;
    found = true;
    passed = ok;
    const assisted = wrong || (shown && mode !== "recall" && mode !== "sentence");
    passed = ok && !assisted;
    const { room, item } = context();
    if (ok && !assisted) score++;
    if (mode === "mission") mark(base.id + "~mission" + cursor, ok && !assisted, base.id, assisted);
    else if (!(mode === "listen" && !heard)) mark(item.id + "~" + mode, ok && !assisted, room.id, assisted);
    refresh();
  }
  async function click(id, arg) {
    const { room, item, name, target } = context();
    if (id === "world-mode") {
      const newMode = methods[Number(arg)];
      if (newMode === mode && cursor >= order.length) {
        start(base, newMode);
        refresh();
        return;
      }
      go("world/" + base.id + "/" + newMode);
      return;
    }
    if (id === "layout") {
      v = 1 - v;
      heard = false;
      layout = shuffled(layout);
      refresh();
      return;
    }
    if (id === "world-again") {
      const other = 1 - v;
      start(base, mode, "", other);
      v = other;
      refresh();
      return;
    }
    if (id === "word-note") {
      note("item:" + item.id, name, item.line);
      return;
    }
    if (id === "focus-skill") {
      go("world/" + base.id + "/" + arg + "/" + item.id);
      return;
    }
    if (id === "world-next") {
      if (!found) return;
      cursor++;
      resetTurn();
      refresh();
      return;
    }
    if (id === "pin") {
      const i = Number(arg);
      if (mode === "explore") {
        cursor = order.indexOf(i);
        if (cursor < 0) {
          order = room.items.map((_, j) => j);
          cursor = i;
        }
        refresh();
        return;
      }
      if (found || cursor >= order.length) return;
      if (mode === "listen" && !shown && !heard) {
        api.toast(t("請先播放，或按提示改用文字。", "Listen first or open the hint."));
        return;
      }
      if (i === target) finish(true);
      else {
        miss = i;
        wrong = true;
        refresh();
      }
      return;
    }
    if (id === "world-skip") {
      finish(false);
      return;
    }
    if (id === "world-help" || id === "world-check") {
      shown = true;
      refresh();
      return;
    }
    if (id === "world-rate") {
      finish(arg === "1");
      return;
    }
    if (id === "play-world") {
      const text =
        mode === "listen" ? name : mode === "variation" ? variantTerm(item, v) : mission[cursor].line;
      const old = activeKey,
        at = cursor;
      if ((await listen(text, p().mode === 0)) && old === activeKey && cursor === at) heard = true;
    }
  }
  function submit(form) {
    if (form.dataset.form !== "word-spell") return;
    guess = form.elements.word.value;
    const { item } = context();
    if (accepts(item, guess, v)) finish(true);
    else {
      wrong = true;
      refresh();
      document.querySelector("#fp-word")?.select();
    }
  }
  return {
    enter,
    browser,
    click,
    submit,
    edit: (value) => {
      guess = value;
    },
    leave: () => {
      activeKey = null;
    },
  };
}
