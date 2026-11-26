/**
 * 아들의 진행 상황(로드맵 체크, 자가진단 체크, 제출 체크리스트, 완곡 수).
 * 항상 이 브라우저에 저장하고, 로그인한 뷰어가 쓸 수 있으면 계정의 비공개 문서
 * data/users/<id>/progress 에도 저장해서 휴대폰과 PC가 같은 기록을 보게 한다.
 */
import { prefs } from "./util";

export interface Progress {
  done: Record<string, number>;
  skills: Record<string, number>;
  sub: Record<string, number>;
  songs: number;
}

declare global {
  interface Window { claude?: { use(name: string): Promise<any> } }
}

const KEY = "progress-v2";

function load(): Progress {
  const p = prefs.get<Partial<Progress> | null>(KEY, null);
  const legacyDone = prefs.get<Record<string, number>>("done", {});
  return {
    done: p?.done ?? legacyDone,
    skills: p?.skills ?? {},
    sub: p?.sub ?? {},
    songs: typeof p?.songs === "number" ? p.songs : 0,
  };
}

export const state: Progress = load();

const listeners = new Set<() => void>();
/** 다른 기기에서 바뀐 기록이 들어왔을 때 다시 그리기 */
export function onRemoteChange(fn: () => void): void { listeners.add(fn); }

export function toggle(bucket: "done" | "skills" | "sub", id: string, on: boolean): void {
  if (on) state[bucket][id] = Date.now(); else delete state[bucket][id];
  commit();
}

export function setSongs(n: number): void {
  state.songs = Math.max(0, Math.min(99, Math.round(n)));
  commit();
}

export function resetRoadmap(): void { state.done = {}; commit(); }

function commit(): void { prefs.set(KEY, state); queueSync(); }

/* ---------- 계정 동기화 ---------- */

let progRef: any = null;
let writing = false, pending = false;
let syncTimer: number | undefined;

function setSync(on: boolean, txt: string): void {
  document.querySelectorAll<HTMLElement>("[data-sync]").forEach(el => {
    el.classList.toggle("on", on);
    const t = el.querySelector("[data-sync-txt]");
    if (t) t.textContent = txt;
  });
}

function queueSync(): void {
  if (!progRef) return;
  clearTimeout(syncTimer);
  syncTimer = window.setTimeout(flush, 700);
}

async function flush(): Promise<void> {
  if (!progRef) return;
  if (writing) { pending = true; return; }
  writing = true;
  try {
    await progRef.set({ done: state.done, skills: state.skills, sub: state.sub, songs: state.songs, updatedAt: Date.now() });
    setSync(true, "계정에 동기화됨");
  } catch {
    progRef = null;
    setSync(false, "이 기기에 저장됨");
  }
  writing = false;
  if (pending) { pending = false; flush(); }
}

export async function initSync(): Promise<void> {
  try {
    if (!window.claude || typeof window.claude.use !== "function") return;
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return;
    const uid = await user.id();
    if (!uid) return;
    const ref = db.doc("data/users/" + uid + "/progress");
    let settled = false;
    const t = window.setTimeout(() => { if (!settled) setSync(false, "이 기기에 저장됨 (동기화 연결 대기)"); }, 10000);
    ref.onSnapshot((snap: any) => {
      if (!snap.metadata.fromCache) { settled = true; clearTimeout(t); }
      progRef = ref;
      if (snap.exists && !snap.metadata.hasPendingWrites) {
        const r = snap.data() || {};
        state.done = { ...(r.done || {}) };
        state.skills = { ...(r.skills || {}) };
        state.sub = { ...(r.sub || {}) };
        state.songs = typeof r.songs === "number" ? r.songs : 0;
        prefs.set(KEY, state);
        listeners.forEach(fn => fn());
      }
      setSync(true, "계정에 동기화됨");
    }, () => { settled = true; clearTimeout(t); progRef = null; setSync(false, "이 기기에 저장됨"); });
  } catch { /* 이 기기에만 저장 */ }
}
