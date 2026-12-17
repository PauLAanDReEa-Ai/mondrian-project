const IDLE_MS = 60_000;
let idleTimer;
let wakeLock;
const sessionKey = "neoplastix-kiosk-session";

function kioskUrl() {
  const base = document.documentElement.dataset.base || "/";
  return new URL(base.replace(/\/$/, "/") + "kiosk/", window.location.origin).href;
}
function readSession() {
  try { return JSON.parse(sessionStorage.getItem(sessionKey) || "{starts:0,interactions:0}"); } catch { return { starts: 0, interactions: 0 }; }
}
function writeSession(next) { try { sessionStorage.setItem(sessionKey, JSON.stringify(next)); } catch {} }
function count(name) { const data = readSession(); data[name] = (data[name] || 0) + 1; writeSession(data); }
function resetIdleTimer() { clearTimeout(idleTimer); idleTimer = setTimeout(() => window.location.assign(kioskUrl()), IDLE_MS); }
async function requestWakeLock() { if (!("wakeLock" in navigator)) return; try { wakeLock = await navigator.wakeLock.request("screen"); } catch { wakeLock = null; } }
function startKioskRuntime() {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) root.classList.add("kiosk-attract");
  count("starts");
  ["pointerdown", "pointermove", "keydown", "touchstart"].forEach((type) => window.addEventListener(type, () => { count("interactions"); resetIdleTimer(); }, { passive: true }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !wakeLock) requestWakeLock(); });
  requestWakeLock(); resetIdleTimer();
}
if ("serviceWorker" in navigator) {
  const base = document.documentElement.dataset.base || "/";
  navigator.serviceWorker.register(new URL("sw.js", new URL(base, window.location.origin)), { scope: base }).catch(() => {});
}
if (document.documentElement.dataset.kiosk === "true" || new URLSearchParams(location.search).get("profile") === "kiosk") startKioskRuntime();
