import { esc } from "./controls.js";
import { readState, persist, backupText } from "./model.js";
import { snapshot, syncDecision } from "./sync-model.js";

const authURL = "https://ep-summer-star-birbpkg9.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth";
const progressURL = "https://br-noisy-leaf-bi83hyfv-progress.compute.c-5.ap-southeast-1.aws.neon.tech/";
const rememberKey = "fluentpath.session.v1";
const guestKey = "fluentpath.en.v1";
const cacheKey = (id) => "fluentpath.progress.v1." + id;
const cache = (id) => JSON.parse(localStorage.getItem(cacheKey(id)) || "null");

export function createAccount({ state, panel, dialog, replace, t, toast, download }) {
  let auth,
    user,
    profile,
    timer,
    busy = false,
    conflict,
    email = "",
    status = "",
    request;
  let generation = 0;
  const button = (id, label, css = "") =>
    `<button type="button" class="fp-btn ${css}" data-account="${id}">${esc(label)}</button>`;
  const signed = () => Boolean(user && profile);
  const text = () =>
    conflict
      ? t("版本衝突", "Conflict")
      : status || (user ? t("選擇進度", "Set up") : t("登入", "Sign in"));
  const show = () => dialog.open && dialog.querySelector("#account-body");
  function paint() {
    const el = document.getElementById("account-button");
    if (el) {
      el.textContent = text();
      el.classList.toggle("attention", Boolean(conflict || profile?.dirty));
    }
    if (show()) open();
  }
  async function client() {
    if (!auth) {
      const { createAuthClient } = await import("./vendor/neon-auth.js");
      auth = createAuthClient(authURL);
    }
    return auth;
  }
  function open() {
    const description = t(
      "登入後可跨裝置同步進度、錯題、筆記、作答草稿和偏好。照片與錄音只留在本機。",
      "Sync progress, reviews, notes, drafts and preferences. Photos and recordings stay on this device.",
    );
    let body;
    if (!user) {
      body = `<p>${description}</p>
      ${button("google", t("使用 Google 登入", "Continue with Google"), "google-login")}
      <div class="or">${t("或使用 Email 驗證碼", "Or use an email code")}</div>
      <form id="account-form">
        ${
          email
            ? `<p>${t("驗證碼已寄至", "Code sent to")} ${esc(email)}</p><label>${t("驗證碼", "Code")}<input name="code" inputmode="numeric" pattern="[0-9]{6}" required autocomplete="one-time-code" maxlength="6" placeholder="000000"></label>`
            : `<label>Email<input type="email" name="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label>`
        }
        <button class="fp-btn accent">${email ? t("驗證並登入", "Verify code") : t("寄送登入碼", "Send code")}</button>
      </form>
      ${email ? button("reset", t("重新輸入 Email", "Change email"), "quiet") : ""}
      <small>${t("首次登入會建立帳號。訪客進度獨立保留，稍後可選擇複製。", "First sign-in creates an account. Guest progress stays separate.")}</small>`;
    } else {
      const compare = (x) => `${x.xp} XP · ${Object.keys(x.notes).length} ${t("則筆記", "notes")}`;
      body = `<b>${esc(user.email)}</b><p>${description}</p>`;
      if (conflict) {
        body += `<h3>${t("另一台裝置也有更新", "Changes on another device")}</h3>
        <p>${t("本機", "This device")} · ${compare(state)}<br>${t("雲端", "Cloud")} · ${compare(conflict.state)}</p>
        <small>${t("選用一份後會取代另一份。建議先下載備份。", "One version will replace the other. Download copies first.")}</small>
        <div class="fp-actions">${button("backup", t("下載本機", "Save local"))}${button("backup-cloud", t("下載雲端", "Save cloud"))}
        ${button("pull", t("採用雲端", "Use cloud"))}${button("push", t("採用本機", "Use local"))}</div>`;
      } else if (!profile && !status) {
        body += `<p>${t("第一次同步要從哪裡開始？", "Where would you like to start?")}</p><small>${t("訪客", "Guest")} · ${compare(state)}</small>
        <div class="fp-actions">${button("copy", t("複製訪客進度", "Copy guest progress"), "accent")}${button("empty", t("從零開始", "Start fresh"))}</div>`;
      } else {
        body += `<p role="status">${esc(status)} ${profile?.updated_at ? esc(new Date(profile.updated_at).toLocaleString()) : ""}</p>
          <div class="fp-actions">${button("sync", t("立即同步", "Sync now"), "accent")}${profile ? button("backup", t("下載備份", "Export")) : ""}</div>`;
      }
      body += button("out", t("登出並返回訪客", "Sign out"), "quiet");
    }
    panel(
      user ? t("帳號與同步", "Account & sync") : t("登入 FluentPath", "Sign in"),
      `<div id="account-body"><fieldset ${busy ? "disabled" : ""}>${body}</fieldset></div>`,
    );
  }
  function write(row) {
    localStorage.setItem(cacheKey(user.id), JSON.stringify(row));
    profile = row;
  }
  function save(value) {
    if (!signed()) return persist(value);
    write({ ...profile, state: value, dirty: true });
    if (conflict) return;
    status = t("待同步", "Pending");
    clearTimeout(timer);
    timer = setTimeout(() => void sync(), 900);
    paint();
  }
  async function api(id, data) {
    const { data: sessionData } = await auth.getSession();
    // The vanilla adapter injects the signed JWT from set-auth-jwt into session.token.
    const token = sessionData?.session?.token;
    if (sessionData?.user?.id !== id || token?.split(".").length !== 3) throw Error("401");
    const res = await fetch(progressURL, {
      method: data ? "PUT" : "GET",
      cache: "no-store",
      credentials: "omit",
      signal: AbortSignal.timeout(18000),
      headers: {
        Authorization: "Bearer " + token,
        "X-Account": id,
        ...(data ? { "Content-Type": "application/json" } : {}),
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!res.ok) throw Error(String(res.status));
    return res.json();
  }
  function load(row) {
    const value = snapshot(row.state);
    write({ ...row, dirty: false, state: value });
    replace(value);
  }
  async function exchange(forceRead) {
    const id = user.id,
      ticket = generation;
    const current = () => generation === ticket && user?.id === id;
    if (forceRead || !profile?.dirty) {
      const remote = await api(id);
      if (!current()) return;
      const decision = syncDecision(profile, remote);
      if (decision === "choose") {
        status = "";
        open();
        return;
      }
      if (decision === "download") load(remote);
      if (decision === "conflict") {
        conflict = remote;
        open();
        return;
      }
    }
    while (current() && profile?.dirty && !conflict) {
      const sent = profile;
      try {
        const row = await api(id, { revision: sent.revision, state: snapshot(sent.state) });
        if (!current()) return;
        write({ ...profile, ...row, dirty: profile !== sent });
      } catch (error) {
        if (error.message !== "409") throw error;
        const remote = await api(id);
        if (!current()) return;
        conflict = remote;
        open();
        return;
      }
    }
    if (current()) status = t("已同步", "Synced");
  }
  function sync(forceRead = false) {
    clearTimeout(timer);
    if (!user || conflict) return;
    if (request) return request;
    const ticket = generation;
    status = t("同步中", "Syncing");
    paint();
    request = exchange(forceRead)
      .catch((error) => {
        if (ticket !== generation) return;
        status =
          error.message === "401"
            ? t("登入逾時", "Expired")
            : error.message === "413"
              ? t("備份過大", "Too large")
              : t("同步失敗", "Retry sync");
        if (show())
          toast(
            t(
              "請檢查網路、登入狀態或瀏覽器 Cookie 設定。本機資料已保留。",
              "Check your connection and cookies. Local data is safe.",
            ),
          );
      })
      .finally(() => {
        if (ticket === generation) {
          request = null;
          paint();
        }
      });
    return request;
  }
  async function connect() {
    const { data, error } = await (await client()).getSession();
    if (error || !data?.user) throw Error("session");
    user = data.user;
    localStorage.setItem(rememberKey, "1");
    profile = cache(user.id);
    if (profile) replace(snapshot(profile.state));
    email = "";
    await sync(true);
  }
  function detach() {
    generation++;
    clearTimeout(timer);
    request = null;
    if (user && profile && !profile.dirty && !cache(user.id)?.dirty)
      localStorage.removeItem(cacheKey(user.id));
    user = null;
    profile = null;
    conflict = null;
    email = status = "";
    localStorage.removeItem(rememberKey);
    dialog.close();
    replace(readState());
    paint();
  }
  async function perform(act, form) {
    if (busy) return;
    busy = true;
    if (show()) dialog.querySelector("fieldset").disabled = true;
    try {
      const sdk = await client();
      if (act === "google") {
        sessionStorage.setItem(rememberKey, "oauth");
        const { error } = await sdk.signIn.social({
          provider: "google",
          callbackURL: location.origin + location.pathname,
        });
        if (error) {
          sessionStorage.removeItem(rememberKey);
          throw Error("oauth");
        }
      } else if (act === "email") {
        const address = form.get("email").trim();
        const { error } = await sdk.emailOtp.sendVerificationOtp({ email: address, type: "sign-in" });
        if (error) throw Error("email");
        email = address;
      } else if (act === "verify") {
        const { error } = await sdk.signIn.emailOtp({ email, otp: form.get("code").trim() });
        if (error) throw Error("code");
        await connect();
      } else if (act === "reset") email = "";
      else if (act === "out") {
        await request;
        if (profile?.dirty && !conflict) await sync();
        if (
          profile?.dirty &&
          !confirm(
            t(
              "仍有未同步的進度，會暫存在此瀏覽器，確定登出？",
              "Unsynced work will remain cached. Sign out?",
            ),
          )
        )
          return;
        const { error } = await sdk.signOut();
        if (error) throw Error("signout");
        detach();
      } else if (act === "copy" || act === "empty") {
        const value =
          act === "copy"
            ? snapshot(state)
            : snapshot({ xp: 0, notes: {}, mistakes: {}, days: {}, cleared: {}, mastered: {} });
        write({ state: value, revision: 0, dirty: true });
        replace(value);
        await sync();
      } else if (act === "sync") await sync(true);
      else if (act === "backup" || act === "backup-cloud")
        download(
          backupText(act === "backup" ? state : conflict.state),
          "application/json",
          "fluentpath-" + act + ".json",
        );
      else if (conflict && ["pull", "push"].includes(act)) {
        if (!confirm(t("確定要以選取的版本取代另一份？", "Replace the other version?"))) return;
        if (act === "pull") load(conflict);
        else write({ ...profile, revision: conflict.revision, dirty: true });
        conflict = null;
        await sync(true);
      }
    } catch (error) {
      const message =
        error.message === "code"
          ? t("驗證碼錯誤或已失效。", "Invalid or expired code.")
          : t(
              "無法完成操作，請稍後再試。若已驗證，請確認允許跨站 Cookie。",
              "Please retry and check cross-site cookie settings.",
            );
      setTimeout(() => toast(message), 0);
    } finally {
      busy = false;
      paint();
    }
  }
  dialog.addEventListener("submit", (event) => {
    if (event.target.id !== "account-form") return;
    event.preventDefault();
    void perform(email ? "verify" : "email", new FormData(event.target));
  });
  dialog.addEventListener("click", (event) => {
    const act = event.target.closest("[data-account]")?.dataset.account;
    if (act) void perform(act);
  });
  window.addEventListener("online", () => void sync(true));
  document.addEventListener("visibilitychange", () => {
    if (user && (!document.hidden || profile?.dirty)) void sync(!document.hidden);
  });
  window.addEventListener("storage", (e) => {
    if (e.key === rememberKey && !e.newValue && user) {
      detach();
      return;
    }
    if (e.key === guestKey && !signed()) replace(readState());
    if (!signed() || conflict || e.key !== cacheKey(user.id) || !e.newValue) return;
    const next = cache(user.id);
    if (!next || next.revision < profile.revision) return;
    if (profile.dirty) return;
    profile = next;
    replace(snapshot(next.state));
    status = profile.dirty ? t("待同步", "Pending") : t("已同步", "Synced");
    if (profile.dirty) {
      clearTimeout(timer);
      timer = setTimeout(() => void sync(true), 4000);
    }
    paint();
  });
  async function init() {
    try {
      const returned =
        sessionStorage.getItem(rememberKey) ||
        new URLSearchParams(location.search).has("neon_auth_session_verifier");
      if (!returned && !localStorage.getItem(rememberKey)) return;
      sessionStorage.removeItem(rememberKey);
      if (returned) open();
      busy = true;
      await connect();
    } catch {
      if (!user) localStorage.removeItem(rememberKey);
      toast(t("未能恢復登入，目前使用訪客進度。", "Could not restore sign-in. Using guest progress."));
    } finally {
      busy = false;
      paint();
    }
  }
  return { save, open, init, text, signed };
}
