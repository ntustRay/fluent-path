// Generated from src/recorder.js. Run npm run build:recorder to update.

// node_modules/camera-microphone-kit/index.js
function isMediaCaptureSupported(devices = globalThis.navigator?.mediaDevices) {
  return typeof devices?.getUserMedia === "function";
}
async function openMediaStream(constraints, devices = globalThis.navigator?.mediaDevices) {
  if (typeof devices?.getUserMedia !== "function") {
    throw new DOMException(
      "Media capture requires a supported browser and a secure context (HTTPS or localhost).",
      "NotSupportedError"
    );
  }
  return devices.getUserMedia(constraints);
}
function openMicrophone(audio = true, devices) {
  return openMediaStream({ audio, video: false }, devices);
}
function stopMediaStream(stream) {
  for (const track of stream.getTracks()) {
    track.stop();
  }
}

// src/recorder.js
function mountRecorder(container, {
  maxSeconds = 60,
  beforeRecord,
  beforePlayback,
  onBusyChange
} = {}) {
  if (!Number.isSafeInteger(maxSeconds) || maxSeconds < 1 || maxSeconds > 3600) {
    throw new RangeError("maxSeconds must be between 1 and 3600");
  }
  const doc = container.ownerDocument;
  const view = doc.defaultView;
  const button = doc.createElement("button");
  button.type = "button";
  button.className = "mc-button";
  button.textContent = "開始錄音";
  const clock = doc.createElement("span");
  const status = doc.createElement("span");
  status.setAttribute("role", "status");
  const playback = doc.createElement("audio");
  playback.controls = true;
  playback.hidden = true;
  playback.setAttribute("aria-label", "回聽我的錄音");
  const row = doc.createElement("div");
  row.className = "mc-toolbar";
  row.append(button, clock, status);
  container.append(row, playback);
  const devices = view?.navigator.mediaDevices ?? null;
  const supported = isMediaCaptureSupported(devices) && Boolean(view.MediaRecorder);
  button.disabled = !supported;
  if (!supported) status.textContent = "此瀏覽器無法錄音，請使用支援麥克風的 HTTPS 頁面。";
  let current = null;
  let objectUrl = null;
  function clearPlayback() {
    playback.pause();
    playback.removeAttribute("src");
    playback.load();
    playback.hidden = true;
    if (objectUrl) view.URL.revokeObjectURL(objectUrl);
    objectUrl = null;
  }
  function release(session) {
    view.clearInterval(session.timer);
    if (session.stream) stopMediaStream(session.stream);
  }
  function finish(session, message) {
    release(session);
    if (current !== session) return;
    current = null;
    button.disabled = !supported;
    button.textContent = "開始錄音";
    clock.textContent = "";
    status.textContent = message;
    onBusyChange?.(false);
  }
  function stop(session) {
    if (current !== session || session.recorder?.state !== "recording") return;
    button.disabled = true;
    session.recorder.stop();
  }
  async function record() {
    if (current) return stop(current);
    if (!supported) return;
    const session = { stream: null, recorder: null, timer: null };
    current = session;
    button.disabled = true;
    status.textContent = "等待麥克風權限…";
    playback.pause();
    try {
      let updateClock = function() {
        const remaining = Math.max(0, Math.ceil((deadline - view.performance.now()) / 1e3));
        clock.textContent = "剩餘 " + remaining + " 秒";
        if (!remaining) stop(session);
      };
      beforeRecord?.();
      onBusyChange?.(true);
      const stream = await openMicrophone(true, devices);
      session.stream = stream;
      if (current !== session) return release(session);
      const recorder = new view.MediaRecorder(stream);
      session.recorder = recorder;
      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onerror = () => finish(session, "錄音中斷，請重新錄製。");
      recorder.onstop = () => {
        if (current !== session) return;
        if (!chunks.length) return finish(session, "沒有錄到聲音，請重試。");
        const audio = new Blob(chunks, { type: recorder.mimeType || chunks[0].type });
        clearPlayback();
        objectUrl = view.URL.createObjectURL(audio);
        playback.src = objectUrl;
        playback.hidden = false;
        finish(session, "錄音完成，可以回聽。");
      };
      stream.getAudioTracks().forEach((track) => {
        track.addEventListener("ended", () => stop(session), { once: true });
      });
      recorder.start();
      const deadline = view.performance.now() + maxSeconds * 1e3;
      button.textContent = "停止錄音";
      button.disabled = false;
      status.textContent = "錄音中";
      updateClock();
      session.timer = view.setInterval(updateClock, 150);
    } catch (error) {
      finish(session, error?.name === "NotAllowedError" ? "麥克風權限尚未開啟，可以調整權限後重試。" : "麥克風無法錄音，請確認裝置後重試。");
    }
  }
  function onPlay() {
    if (current) playback.pause();
    else beforePlayback?.();
  }
  function reset() {
    const session = current;
    if (session) {
      stop(session);
      finish(session, "");
    }
    clearPlayback();
  }
  button.addEventListener("click", record);
  playback.addEventListener("play", onPlay);
  view?.addEventListener("pagehide", reset);
  return () => {
    view?.removeEventListener("pagehide", reset);
    button.removeEventListener("click", record);
    playback.removeEventListener("play", onPlay);
    reset();
    row.remove();
    playback.remove();
  };
}
export {
  mountRecorder
};
