import { PHASES } from "../data/admissionsData";
import { onRemoteChange, resetRoadmap, state, toggle } from "../state";
import { $, checkbox, phaseNow, prefs } from "../util";

const ALL_IDS = PHASES.flatMap(p => p.cats.flatMap(c => c.items.map(i => i[0])));

export function initRoadmap(): void {
  const NOW = phaseNow();
  let openPh = prefs.get<string | null>("openPh", null) ?? NOW;

  const master = () => {
    const n = ALL_IDS.filter(i => state.done[i]).length;
    const pc = Math.round(n / ALL_IDS.length * 100);
    $("#pct").innerHTML = `${pc}%<small>${n} / ${ALL_IDS.length} 미션</small>`;
    $("#vu").style.width = pc + "%";
  };

  const render = () => {
    $("#phases").innerHTML = PHASES.map(p => {
      const ids = p.cats.flatMap(c => c.items.map(i => i[0]));
      const n = ids.filter(i => state.done[i]).length;
      const isOpen = openPh === p.id;
      return `<div class="phase ${p.id === NOW ? "now" : ""}">
        <button class="ph-head" data-ph="${p.id}" aria-expanded="${isOpen}">
          <div><h3>${p.title}${p.id === NOW ? '<span class="now-pill">NOW</span>' : ""}</h3><div class="when">${p.when}</div></div>
          <div class="score">${n} / ${ids.length}<br><span style="color:var(--muted)">${isOpen ? "접기 ▲" : "펼치기 ▼"}</span></div>
          <div class="mini"><i style="width:${ids.length ? n / ids.length * 100 : 0}%"></i></div>
        </button>
        <div class="ph-body" ${isOpen ? "" : "hidden"}>
          <p class="goal">${p.goal}</p>
          ${p.cats.map(c => `<div class="cat"><h4>${c.name}</h4>${c.items.map(([id, t, sub]) => checkbox(id, !!state.done[id], t, sub)).join("")}</div>`).join("")}
        </div></div>`;
    }).join("");
    master();
  };

  $("#phases").addEventListener("click", e => {
    const h = (e.target as HTMLElement).closest<HTMLElement>(".ph-head"); if (!h) return;
    openPh = openPh === h.dataset.ph ? "" : h.dataset.ph!; prefs.set("openPh", openPh); render();
  });
  $("#phases").addEventListener("change", e => {
    const cb = (e.target as HTMLElement).closest<HTMLInputElement>("input[data-id]"); if (!cb) return;
    toggle("done", cb.dataset.id!, cb.checked);
    const ph = cb.closest(".phase")!;
    const inputs = [...ph.querySelectorAll<HTMLInputElement>("input[data-id]")];
    const n = inputs.filter(i => i.checked).length;
    ph.querySelector(".score")!.firstChild!.textContent = `${n} / ${inputs.length}`;
    (ph.querySelector(".mini i") as HTMLElement).style.width = (n / inputs.length * 100) + "%";
    master();
  });

  const resetUI = () => {
    $("#resetBox").innerHTML = '<button class="reset" id="resetBtn">체크 전체 초기화</button>';
    $("#resetBtn").addEventListener("click", () => {
      $("#resetBox").innerHTML = '<span class="confirm">정말 모두 지울까? <button id="rsYes">지우기</button><button id="rsNo">취소</button></span>';
      $("#rsYes").addEventListener("click", () => { resetRoadmap(); render(); resetUI(); });
      $("#rsNo").addEventListener("click", resetUI);
    });
  };
  resetUI();
  render();
  onRemoteChange(render);
}
