import { action, esc, link, plainTitle, recordVoice, say } from "./controls.js";
import { normalizeWord } from "./learning.js";

function openAlbum() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("fluentpath-photos", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("pictures", { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function photoStore(method, value) {
  const db = await openAlbum();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("pictures", method === "getAll" ? "readonly" : "readwrite");
      const request = tx.objectStore("pictures")[method](value);
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
async function thumbnail(file) {
  if (!file?.type.startsWith("image/") || file.size > 24 * 1024 * 1024)
    throw Error("Please choose a photo under 24 MB.");
  const img = new Image(),
    url = URL.createObjectURL(file);
  try {
    img.src = url;
    await img.decode();
    const scale = Math.min(1, 1440 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.83);
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function createAlbum(api) {
  const { t, refresh, go, mark, toast, p, save } = api;
  let album = null,
    failed = false,
    id = "",
    point = null,
    selected = 0,
    testing = false,
    answer = "",
    busy = false;
  const current = () => album?.find((x) => x.id === id);
  function reset() {
    point = null;
    testing = false;
    selected = 0;
    answer = "";
  }
  async function reload() {
    try {
      album = await photoStore("getAll");
      failed = false;
    } catch {
      failed = true;
    }
    if (location.hash.startsWith("#photos")) refresh();
  }
  function render(key) {
    if (id !== key) {
      id = key;
      reset();
    }
    if (failed)
      return `<p>${t("無法開啟裝置相簿，請確認已允許網站儲存資料。", "Allow site storage to open your album.")}</p>${action("album-retry", t("重試", "Retry"))}`;
    if (!album) {
      if (!busy) {
        busy = true;
        void reload().finally(() => {
          busy = false;
        });
      }
      return "<p>Loading…</p>";
    }
    const photo = current();
    const intro = `${plainTitle(t("我的環境", "My places"), link("places", t("所有場景", "All places")))}<p class="fp-muted">${t("照片與標記只存在這個瀏覽器，沒有上傳，也不包含在學習 JSON。清除網站資料前請保留自己的原圖。", "Photos and labels stay in this browser, outside the progress backup. Keep your originals before clearing site data.")}</p>`;
    if (!photo)
      return (
        intro +
        `<form class="fp-panel fp-upload" data-form="add-photo"><h2>${t("建立自己的場景", "Create a scene")}</h2><label>${t("場景名稱", "Place name")}<input name="title" required maxlength="60" placeholder="My desk"></label><label>${t("拍照或選擇相片", "Choose or take a photo")}<input name="picture" type="file" required accept="image/*"></label><button class="fp-btn accent">${t("建立場景", "Create")}</button></form><div class="fp-places">${album.map((x) => `<a class="fp-place" href="#photos/${x.id}"><img src="${x.image}" alt=""><div class="fp-place-info"><b>${esc(x.title)}</b><small>${x.tags.length} ${t("個物品", "objects")}</small></div></a>`).join("")}</div>`
      );
    const tag = photo.tags[selected];
    return (
      intro +
      `<div class="fp-between"><h2>${esc(photo.title)}</h2>${link("photos", t("相簿", "Album"))}</div>
 <div class="fp-split"><div class="fp-wall"><div class="fp-photo"><img src="${photo.image}" alt="${esc(photo.title)}" id="fp-photo">
 ${photo.tags.map((tag, n) => `<button class="fp-pin" data-act="photo-tag" data-arg="${n}" aria-pressed="${selected === n && !point}" style="left:${tag.x}%;top:${tag.y}%"><b>${n + 1}</b></button>`).join("")}
 ${point ? `<span class="fp-pin" style="left:${point.x}%;top:${point.y}%"><b>+</b></span>` : ""}</div><div class="fp-caption">${testing ? t("拼出黃色標記的物品。", "Name the marked object.") : t("點相片上的物品新增英文標記。", "Tap any object to add a label.")}</div></div>
 <div class="fp-panel">${point ? `<form data-form="add-tag"><h2>${t("標記物品", "Label this object")}</h2><label>English<input required maxlength="80" name="en" placeholder="desk lamp"></label><label>${t("中文或其他說法", "Translation / alternatives")}<input name="zh" maxlength="100" placeholder="檯燈"></label><label>${t("英文例句", "Example")}<input name="line" maxlength="240" placeholder="Turn on the lamp."></label><div class="fp-actions"><button class="fp-btn accent">${t("儲存", "Save")}</button>${action("photo-cancel", t("取消", "Cancel"))}</div></form>` : testing && tag ? `<form data-form="name-tag"><h2>#${selected + 1}</h2><input required autocomplete="off" spellcheck="false" maxlength="80" name="word" placeholder="Name this object"><button class="fp-btn accent">${t("檢查", "Check")}</button>${action("photo-cancel", t("結束", "End"))}</form><p role="status">${esc(answer)}</p>` : tag ? `<h2>${esc(tag.en)}</h2><p>${esc(tag.zh)}</p><p>${esc(tag.line)}</p><div class="fp-actions">${say(tag.en, t("聽發音", "Listen"))}${recordVoice(tag.line || tag.en, t("跟讀", "Record"))}${action("photo-test", t("看圖拼字", "Spell"), "", "accent")}${action("photo-remove", t("移除標記", "Remove label"))}</div>` : `<p>${t("先選一件物品，填入名稱和例句。", "Tap an object, then add its name and an example.")}</p>`}
 ${!testing && !point ? action("photo-center", t("在中央新增標記", "Add a center label")) : ""}</div></div><div class="fp-actions">${action("photo-delete", t("刪除這個場景", "Delete this scene"), "", "quiet")}</div>`
    );
  }
  function pointAt(x, y) {
    if (testing) return;
    point = { x: Math.min(95, Math.max(5, x)), y: Math.min(94, Math.max(6, y)) };
    refresh();
    document.querySelector("[name=en]")?.focus();
  }
  async function click(act, value) {
    const photo = current();
    if (busy) return;
    if (act === "album-retry") {
      await reload();
      return;
    }
    if (!photo) return;
    if (act === "photo-center") {
      pointAt(50, 50);
      return;
    }
    if (act === "photo-tag") {
      selected = Number(value);
      point = null;
      answer = "";
    }
    if (act === "photo-cancel") reset();
    if (act === "photo-test") {
      testing = true;
      answer = "";
      selected = Math.floor(Math.random() * photo.tags.length);
    }
    if (act === "photo-remove" && confirm(t("移除這個物品標記？", "Remove this label?"))) {
      await photoStore("put", { ...photo, tags: photo.tags.filter((_, i) => i !== selected) });
      delete p().records["photo-" + photo.tags[selected].uid + "~spell"];
      save();
      reset();
      await reload();
      return;
    }
    if (
      act === "photo-delete" &&
      confirm(t("永久移除這張相片和所有標記？", "Delete this photo and its labels?"))
    ) {
      await photoStore("delete", photo.id);
      for (const tag of photo.tags) delete p().records["photo-" + tag.uid + "~spell"];
      save();
      album = album.filter((x) => x.id !== photo.id);
      go("photos");
      return;
    }
    refresh();
  }
  async function submit(form) {
    if (busy) return;
    const f = new FormData(form),
      type = form.dataset.form,
      photo = current();
    busy = true;
    try {
      if (type === "add-photo") {
        const title = f.get("title").trim();
        if (!title) return;
        const image = await thumbnail(f.get("picture")),
          key = crypto.randomUUID();
        const data = { id: key, title, image, tags: [] };
        await photoStore("put", data);
        album.push(data);
        if (form.isConnected) go("photos/" + key);
      } else if (type === "add-tag" && photo && point) {
        const en = f.get("en").trim();
        if (!en) return;
        const item = {
          ...point,
          en,
          zh: f.get("zh").trim(),
          line: f.get("line").trim(),
          uid: crypto.randomUUID(),
        };
        await photoStore("put", { ...photo, tags: [...photo.tags, item] });
        selected = photo.tags.length;
        point = null;
        await reload();
      } else if (type === "name-tag" && photo) {
        const tag = photo.tags[selected],
          pass = normalizeWord(f.get("word")) === normalizeWord(tag.en);
        answer = (pass ? "✓ " : t("答案是 ", "Answer: ")) + tag.en;
        mark("photo-" + tag.uid + "~spell", pass, photo.id);
        if (pass) selected = (selected + 1) % photo.tags.length;
        refresh();
      }
    } catch (error) {
      toast(
        t("照片無法儲存，請檢查格式和可用空間。", "Check file format and available storage.") +
          " " +
          error.message,
      );
    } finally {
      busy = false;
    }
  }
  return { render, pointAt, click, submit };
}
