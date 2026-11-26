// dist/index.html(완전한 문서)을 Artifact 게시용 조각(dist/artifact.html)으로 바꾼다.
// 게시 시 플랫폼이 <!doctype>/<head>/<body> 골격을 씌우므로 title, meta, link, style, body, script만 남긴다.
import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");
const pick = (re) => [...html.matchAll(re)].map((m) => m[0]);
const title = pick(/<title>[\s\S]*?<\/title>/g);
const metas = pick(/<meta name="claude:[^>]*>/g);
const links = pick(/<link rel="(?:preconnect|stylesheet)"[^>]*>/g);
const styles = pick(/<style[^>]*>[\s\S]*?<\/style>/g);
const scripts = pick(/<script type="module"[^>]*>[\s\S]*?<\/script>/g);
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1].replace(/<script type="module"[^>]*>[\s\S]*?<\/script>/g, "");
const out = [...title, ...metas, ...links, ...styles, body.trim(), ...scripts].join("\n");
writeFileSync("dist/artifact.html", out + "\n");
console.log(`dist/artifact.html ${(out.length / 1024).toFixed(1)} KB`);
