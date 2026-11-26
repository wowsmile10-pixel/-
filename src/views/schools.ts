import { EXAMS, SCHOOLS, type School } from "../data/admissionsData";
import { $, dots, prefs } from "../util";

const bar = (r: number) => `<div class="bar"><i style="width:${r}%"></i><s style="width:${100 - r}%"></s></div>`;
const tags = (s: School) =>
  s.majors.map(m => `<span class="tag">${m}</span>`).join("") + (s.prod ? '<span class="tag prod">미디·프로덕션 특화</span>' : "");

export function initSchools(): void {
  let fTier = prefs.get("fTier", "all");
  let fProd = prefs.get("fProd", false);

  const render = () => {
    const list = SCHOOLS.filter(s => (fTier === "all" || (fTier === "short" ? s.short : !s.short)) && (!fProd || s.prod));
    $("#schoolCount").textContent = `${list.length} / ${SCHOOLS.length} 학교`;
    $("#schoolGrid").innerHTML = list.map(s => `
      <button class="card" data-id="${s.id}" aria-haspopup="dialog">
        <div class="card-top">
          <div><h3>${s.name}</h3><div class="loc">${s.loc} · ${s.years.split(" (")[0]}</div></div>
          <span class="tier ${s.tc}">${s.tierLabel}</span>
        </div>
        <div class="majors">${tags(s)}</div>
        <div class="meter">
          <div class="lab"><span>실기 비중 (경향)</span><span class="mono">≈${s.ratio}%</span></div>${bar(s.ratio)}
        </div>
        <div class="fit">${dots(s.hiphopMidiFit.score)}<span>힙합·미디 적합 · ${s.hiphopMidiFit.label}</span></div>
        <span class="more">실기 체크포인트 보기 →</span>
      </button>`).join("");
  };

  const segs = document.querySelectorAll<HTMLButtonElement>(".seg button");
  const syncFilters = () => {
    segs.forEach(x => x.setAttribute("aria-pressed", x.dataset.f === fTier ? "true" : "false"));
    $("#prodToggle").setAttribute("aria-pressed", String(fProd));
  };
  segs.forEach(b => b.addEventListener("click", () => { fTier = b.dataset.f!; prefs.set("fTier", fTier); syncFilters(); render(); }));
  $("#prodToggle").addEventListener("click", () => { fProd = !fProd; prefs.set("fProd", fProd); syncFilters(); render(); });
  syncFilters(); render();

  $("#examTable").innerHTML = EXAMS.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");

  const modal = $<HTMLDialogElement>("#modal");
  $("#schoolGrid").addEventListener("click", e => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(".card"); if (!c) return;
    const s = SCHOOLS.find(x => x.id === c.dataset.id)!;
    const f = s.hiphopMidiFit;
    $("#mTier").textContent = s.tierLabel;
    $("#mTitle").textContent = s.name;
    $("#mBody").innerHTML = `
      <div class="badges">
        <span class="badge fit${f.score}">${dots(f.score)} 힙합·미디 적합 ${f.score}/5</span>
        <span class="badge">실기 ≈${s.ratio}%</span>
        ${s.prod ? '<span class="badge fit5">프로덕션 특화</span>' : ""}
        <span class="badge">${s.loc}</span>
      </div>
      <div class="m-sec"><h4>실기 진행 방식 (경향)</h4><ol class="flow">${s.practicalFormat.map(x => `<li><span>${x}</span></li>`).join("")}</ol></div>
      <div class="m-sec"><h4>힙합·미디 지망생 적합도</h4>
        <div class="badges"><span class="badge fit${f.score}">${f.label}</span></div>
        <p class="strategy">${f.strategy}</p></div>
      <div class="m-sec"><h4>감점 주의 포인트</h4><ul class="watch">${s.watchOut.map(x => `<li><span>${x}</span></li>`).join("")}</ul></div>
      <div class="m-sec"><h4>① 학제 · 소재지</h4>
        <dl class="kv"><dt>학제</dt><dd>${s.years}</dd><dt>소재지</dt><dd>${s.loc}</dd></dl></div>
      <div class="m-sec"><h4>② 관련 세부 전공</h4><div class="majors">${tags(s)}</div></div>
      <div class="m-sec"><h4>③ 수시 반영 경향 · 시험 구성</h4>
        <div class="meter"><div class="lab"><span>${s.ratioText}</span><span class="mono">≈${s.ratio}%</span></div>${bar(s.ratio)}</div>
        <ul style="margin-top:8px">${s.exams.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="m-sec"><h4>④ 이 학교만의 강점</h4><ul>${s.strengths.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="m-sec"><h4>④ 출신 아티스트 · 진출 분야</h4>
        <p><b>주요 진출 분야:</b> ${s.careers}</p>
        <p style="color:var(--muted);font-size:13px;margin-top:6px">출신 인물 정보는 중퇴·단기 수강·루머가 섞여 틀린 경우가 많아서 개별 이름은 넣지 않았어. 학과 홈페이지의 '동문 활동', 학과 공식 SNS, 한국음악저작권협회 검색(작곡·편곡 크레딧)으로 직접 확인해 보자.</p></div>
      <p class="note" style="margin:0"><b>확인:</b> 실기 진행 방식과 감점 요소는 최근 경향이야. 2029학년도 모집요강(2028년 5월쯤)에서 다시 확인할 것.</p>`;
    modal.showModal();
    $("#mBody").scrollTop = 0;
  });
  $("#mClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
}
