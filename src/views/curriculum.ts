import { PHASES } from "../data/admissionsData";
import {
  AREAS, DAW_TRACKS, EXPECTED_LEVEL, GENRE_RHYTHM, GRADE_CONVERSION, KEYS_MINIMUM, PRACTICE_VOLUME,
  SCHOOL_RISKS, SONG_TARGETS, SUBMISSION_CHECKLIST, SYNTH_BASICS, WEEKLY_ROUTINE,
  type Area, type AreaId, type DawId,
} from "../data/curriculumData";
import { onRemoteChange, setSongs, state, toggle } from "../state";
import { $, checkbox, phaseNow, prefs } from "../util";

/** Lv1부터 연속으로 모든 기준을 체크한 마지막 레벨 (없으면 0) */
export function levelOf(area: Area, skills: Record<string, number> = state.skills): number {
  let lv = 0;
  for (const l of area.levels) {
    if (l.criteria.every(c => skills[c.id])) lv = l.level; else break;
  }
  return lv;
}

function nextGoals(area: Area, lv: number): { title: string; items: string[] } | null {
  const nxt = area.levels.find(l => l.level === lv + 1);
  if (!nxt) return null;
  return { title: `Lv${nxt.level} ${nxt.title} · ${nxt.target}`, items: nxt.criteria.filter(c => !state.skills[c.id]).map(c => c.text) };
}

function status(lv: number, exp: number): [string, string] {
  if (lv >= exp) return ["ok", "목표 도달"];
  if (lv === exp - 1) return ["go", "진행 중"];
  return ["low", "보강 필요"];
}

const table = (head: string[], rows: string[][]) =>
  `<div class="tblwrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
    rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export function initCurriculum(): void {
  const NOW = phaseNow();
  const nowTitle = PHASES.find(p => p.id === NOW)!.title;
  const exp = EXPECTED_LEVEL[NOW];
  let sel = prefs.get<AreaId>("area", "daw");
  if (!AREAS.some(a => a.id === sel)) sel = "daw";
  let daw = prefs.get<DawId>("daw", "fl");
  if (!(daw in DAW_TRACKS)) daw = "fl";

  const mixer = () => {
    $("#mixer").innerHTML = AREAS.map(a => {
      const lv = levelOf(a), e = exp[a.id];
      const [cls, txt] = status(lv, e);
      const ng = nextGoals(a, lv);
      return `<button class="strip" data-area="${a.id}" aria-pressed="${a.id === sel}" style="--sc:var(${a.color})">
        <span class="nm">${a.name}</span>
        <span class="lv">
          <span class="fader" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= lv ? "on" : ""} ${i === e ? "exp" : ""}"></i>`).join("")}</span>
          <span><span class="big">Lv${lv}<small> / 5</small></span><br><span class="status ${cls}">${txt}</span></span>
        </span>
        <span class="nx">${ng ? "다음: " + (ng.items[0] ?? ng.title) : "모든 단계 완료"}</span>
      </button>`;
    }).join("");
  };

  const side = (a: Area, lv: number): string => {
    if (a.id === "daw") {
      const t = DAW_TRACKS[daw];
      return `
      <div class="kit-block"><h3>주력 DAW별 단계 기능</h3>
        <div class="daw-pick" role="group" aria-label="주력 DAW">${(Object.keys(DAW_TRACKS) as DawId[]).map(k =>
          `<button data-daw="${k}" aria-pressed="${k === daw}">${DAW_TRACKS[k].name}</button>`).join("")}</div>
        <p>${t.pick}</p>
        <div class="daw-lv">${t.byLevel.map((x, i) => `<div class="${i === lv ? "me" : ""}"><b>Lv${i + 1}</b><span>${x}</span></div>`).join("")}</div>
      </div>
      <div class="kit-block"><h3>장르별 리듬 구조 분석표</h3>
        ${table(["장르", "BPM", "드럼·그루브", "베이스·화성", "분석 포인트"], GENRE_RHYTHM)}</div>
      <div class="kit-block"><h3>신디사이저 사운드 디자인 기초</h3>
        <div class="steps">${SYNTH_BASICS.map(([k, v]) => `<div class="step"><div><b>${k}</b>: ${v}</div></div>`).join("")}</div></div>`;
    }
    if (a.id === "keys") {
      return `
      <div class="kit-block"><h3>입시 현장 최소 실기 수준</h3>
        <p>고3 수시 전까지 이 목록을 전부 칠 수 있으면 현장 건반 질문에 막히지 않아.</p>
        <ul>${KEYS_MINIMUM.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="kit-block"><h3>카피·채보 연습량 기준</h3>
        ${table(["시기", "코드 카피 누적", "채보 누적", "청음", "건반"], PRACTICE_VOLUME)}</div>`;
    }
    if (a.id === "portfolio") {
      const today = new Date();
      const nextT = SONG_TARGETS.find(t => today <= new Date(t.by + "T23:59:59")) ?? SONG_TARGETS[SONG_TARGETS.length - 1];
      const subIds = SUBMISSION_CHECKLIST.flatMap(g => g.items.map(i => i.id));
      const subN = subIds.filter(i => state.sub[i]).length;
      return `
      <div class="kit-block"><h3>완곡 데모 누적 카운터</h3>
        <div class="stepper">
          <button id="songMinus" aria-label="완곡 수 줄이기">−</button>
          <output id="songCount" aria-live="polite">${state.songs}</output>
          <button id="songPlus" aria-label="완곡 수 늘리기">+</button>
          <span style="font-size:13px;color:var(--muted)">다음 목표: <b style="color:var(--fg)">${nextT.label}까지 ${nextT.goal}</b></span>
        </div>
        <div class="targets">${SONG_TARGETS.map(t => `<div class="${state.songs >= t.min ? "hit" : ""}"><span>${t.label} · ${t.goal}</span><b class="mono">${state.songs >= t.min ? "달성" : `${state.songs}/${t.min}`}</b></div>`).join("")}</div>
      </div>
      <div class="kit-block"><h3>입시 제출용 자작곡 체크리스트 <span class="subscore">${subN} / ${subIds.length}</span></h3>
        <p>대표작마다 이 목록으로 점검해. 전부 통과하면 Lv5의 두 번째 항목을 체크하자.</p>
        ${SUBMISSION_CHECKLIST.map(g => `<div class="sub-group"><h4>${g.group}</h4>${g.items.map(c => checkbox(c.id, !!state.sub[c.id], c.text, c.detail, "data-sub")).join("")}</div>`).join("")}
      </div>
      <div class="kit-block"><h3>주간 작업 루틴 (학기 중)</h3>
        ${table(["요일", "할 일"], WEEKLY_ROUTINE)}
        <p style="margin-top:10px">시험 2주 전에는 건반 15분만 유지하고 나머지는 시험공부에 쓰자.</p></div>`;
    }
    return `
      <div class="kit-block"><h3>등급 감 잡기: 9등급제 → 5등급제</h3>
        <p>네 학년은 5등급제야. "국어·영어 4~5등급대 유지"라는 말은 예전 9등급제 기준이라, 지금 기준으로는 대략 3등급 이내라는 뜻이야.</p>
        ${table(["9등급제", "누적 비율", "5등급제로는 대략"], GRADE_CONVERSION)}
        <p style="margin-top:10px;font-size:12px">5등급제 누적 비율: 1등급 10%, 2등급 34%, 3등급 66%, 4등급 90%, 5등급 100%.</p></div>
      <div class="kit-block"><h3>실기 위주 전형에서도 내신을 지켜야 하는 이유</h3>
        <div class="risk">${SCHOOL_RISKS.map(r => `<div><b>${r.title}</b>${r.body}</div>`).join("")}</div></div>`;
  };

  const area = () => {
    const a = AREAS.find(x => x.id === sel)!;
    const lv = levelOf(a), e = exp[a.id];
    const [cls, txt] = status(lv, e);
    const ng = nextGoals(a, lv);
    $("#areaView").innerHTML = `
      <div class="area" style="--sc:var(${a.color})">
        <div class="area-head">
          <div class="eyebrow">${nowTitle} 기준 목표 Lv${e}</div>
          <h3>${a.name} · <span style="color:var(--sc)">Lv${lv}</span> <span class="status ${cls}">${txt}</span></h3>
          <p>${a.summary}</p>
          <div class="nextbox"><h4>다음 목표</h4>${ng
            ? `<p style="margin:0 0 6px;font-weight:700">${ng.title}</p><ul>${ng.items.map(i => `<li>${i}</li>`).join("")}</ul>`
            : "<p style=\"margin:0\">모든 단계를 완료했어. 대표작 완성도를 올리는 데 집중하자.</p>"}</div>
        </div>
        <div class="ladder">${a.levels.map(l => {
          const n = l.criteria.filter(c => state.skills[c.id]).length;
          const full = n === l.criteria.length;
          return `<div class="rung ${l.level <= lv ? "done" : ""} ${l.level === lv + 1 ? "cur" : ""}">
            <div class="rung-h"><span class="lvl">Lv${l.level}</span><h4>${l.title}</h4>
              <span class="tg">${l.target}<br><span class="cnt">${full ? "완료" : `${n} / ${l.criteria.length}`}</span></span></div>
            ${l.criteria.map(c => checkbox(c.id, !!state.skills[c.id], c.text, c.detail, "data-skill")).join("")}
          </div>`;
        }).join("")}</div>
        <div class="side">${side(a, lv)}</div>
      </div>`;
  };

  const render = (focusId?: string) => {
    mixer(); area();
    if (focusId) document.getElementById(focusId)?.focus({ preventScroll: true });
  };

  $("#mixer").addEventListener("click", e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>(".strip"); if (!b) return;
    sel = b.dataset.area as AreaId; prefs.set("area", sel); render();
  });
  const view = $("#areaView");
  view.addEventListener("change", e => {
    const t = e.target as HTMLInputElement;
    if (t.dataset.skill) { toggle("skills", t.dataset.skill, t.checked); render(t.id); }
    else if (t.dataset.sub) { toggle("sub", t.dataset.sub, t.checked); render(t.id); }
  });
  view.addEventListener("click", e => {
    const t = e.target as HTMLElement;
    const d = t.closest<HTMLElement>("[data-daw]");
    if (d) { daw = d.dataset.daw as DawId; prefs.set("daw", daw); render(); return; }
    if (t.closest("#songPlus")) { setSongs(state.songs + 1); render("songPlus"); }
    else if (t.closest("#songMinus")) { setSongs(state.songs - 1); render("songMinus"); }
  });

  render();
  onRemoteChange(() => render());
}
