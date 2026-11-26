import { POSTS } from "../data/admissionsData";
import { $, prefs } from "../util";

export function initColumn(): void {
  let cur = prefs.get("post", POSTS[0].id);
  const render = () => {
    if (!POSTS.some(p => p.id === cur)) cur = POSTS[0].id;
    $("#toc").innerHTML = POSTS.map(p =>
      `<button data-id="${p.id}" aria-current="${p.id === cur}"><span class="c">${p.cat}</span><span class="t">${p.title}</span></button>`).join("");
    const p = POSTS.find(x => x.id === cur)!;
    $("#post").innerHTML = `<div class="meta"><span>${p.cat}</span><span>·</span><span>읽는 시간 ${p.read}</span></div><h2>${p.title}</h2><p class="lead">${p.lead}</p>${p.body}`;
  };
  $("#toc").addEventListener("click", e => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button"); if (!b) return;
    cur = b.dataset.id!; prefs.set("post", cur); render();
    if (window.innerWidth < 820) $("#post").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  render();
}
