import { PHASES } from "./data/admissionsData";

export const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document): T =>
  root.querySelector(s) as T;

/** 기기별 편의 설정(탭, 필터 등) 저장. 실패해도 페이지는 동작한다. */
export const prefs = {
  get<T>(k: string, d: T): T {
    try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
  },
  set(k: string, v: unknown): void {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ }
  },
};

/** 오늘 날짜가 속한 로드맵 시기. 시기 사이면 다음 시기, 모두 지났으면 마지막 시기. */
export function phaseNow(today = new Date()): string {
  const cur = PHASES.find(p => today >= new Date(p.start) && today <= new Date(p.end + "T23:59:59"));
  if (cur) return cur.id;
  const next = PHASES.find(p => today < new Date(p.start));
  return next ? next.id : PHASES[PHASES.length - 1].id;
}

export const CHECK_SVG =
  '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3" stroke="#04261a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function checkbox(id: string, checked: boolean, text: string, detail?: string, attr = "data-id"): string {
  return `<label class="mission"><input type="checkbox" id="m-${id}" ${attr}="${id}" ${checked ? "checked" : ""}><span class="box">${CHECK_SVG}</span>
    <span class="txt"><b>${text}</b>${detail ? `<span>${detail}</span>` : ""}</span></label>`;
}

export function dots(score: number): string {
  return `<span class="dots" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= score ? "on" : ""}"></i>`).join("")}</span>`;
}
