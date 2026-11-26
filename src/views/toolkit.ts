import { DAWS, GEAR, HARMONY } from "../data/admissionsData";
import { $ } from "../util";

export function initToolkit(): void {
  $("#dawTable").innerHTML = DAWS.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
  $("#gearList").innerHTML = GEAR.map(g => `<li>${g}</li>`).join("");
  $("#harmonySteps").innerHTML = HARMONY.map(([a, b]) => `<div class="step"><div><b>${a}</b>: ${b}</div></div>`).join("");
  $("#copyBtn").addEventListener("click", () => {
    const pre = $("#refTemplate");
    const fallback = () => {
      const r = document.createRange(); r.selectNodeContents(pre);
      const s = getSelection(); s?.removeAllRanges(); s?.addRange(r);
      $("#copyMsg").textContent = "선택됨. 길게 눌러 복사해 줘";
    };
    try {
      navigator.clipboard.writeText(pre.textContent || "").then(() => { $("#copyMsg").textContent = "복사됨"; }, fallback);
    } catch { fallback(); }
  });
}
