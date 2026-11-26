import { DAD_MSGS, DEADLINE_ISO, KEY_DATES } from "../data/admissionsData";
import { $, prefs } from "../util";

export function initHeader(): void {
  const deadline = new Date(DEADLINE_ISO);
  const tick = () => {
    const ms = Math.max(0, deadline.getTime() - Date.now());
    $("#dd").textContent = "D-" + Math.floor(ms / 864e5);
    $("#hh").textContent = String(Math.floor(ms % 864e5 / 36e5)).padStart(2, "0");
    $("#mm").textContent = String(Math.floor(ms % 36e5 / 6e4)).padStart(2, "0");
  };
  tick(); setInterval(tick, 15000);

  const day = Math.floor((Date.now() + 9 * 36e5) / 864e5);
  $("#dadMsg").textContent = DAD_MSGS[day % DAD_MSGS.length];

  const now = Date.now();
  $("#keydates").innerHTML = KEY_DATES.map(([d, l]) => {
    const left = Math.ceil((new Date(d + "T00:00:00+09:00").getTime() - now) / 864e5);
    return `<span class="chip">${l} <b>${left > 0 ? "D-" + left : "지남"}</b></span>`;
  }).join("");
}

const VIEWS = ["schools", "curriculum", "column", "roadmap", "toolkit"];

export function initTabs(): void {
  const show = (v: string) => {
    if (!VIEWS.includes(v)) v = prefs.get("lastTab", "schools");
    if (!VIEWS.includes(v)) v = "schools";
    VIEWS.forEach(x => {
      $("#view-" + x).hidden = x !== v;
      $("#tab-" + x).setAttribute("aria-selected", x === v ? "true" : "false");
    });
    prefs.set("lastTab", v);
  };
  document.querySelectorAll<HTMLButtonElement>(".tab").forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.view!;
    if (location.hash !== "#" + v) location.hash = v; else show(v);
    b.scrollIntoView({ block: "nearest", inline: "nearest" });
  }));
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1));
}
