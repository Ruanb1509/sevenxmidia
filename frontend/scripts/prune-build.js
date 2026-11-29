/**
 * Roda depois do build de publicação (ver "build" no package.json).
 *
 * A pasta public/ guarda o catálogo de trabalho inteiro: todas as levas de logo (public/kits)
 * e os prints do kit de design (public/design). Isso fica salvo no repositório, mas não é o
 * site: aqui tiramos do que vai ao ar tudo que é de trabalho, deixando só os quatro arquivos
 * do logo que o site usa de verdade (a versão de site e o ícone de guia, nas duas tintas).
 *
 * Se não der para descobrir qual é o logo do site, não apaga nada: melhor publicar a mais
 * do que publicar sem logo.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const build = path.join(root, process.env.BUILD_PATH || "build");
const kits = path.join(build, "kits");

const src = fs.readFileSync(path.join(root, "src", "components", "landing", "kits.jsx"), "utf8");
const m = /SITE_LOGO\s*=\s*\{\s*v:\s*([\d.]+)\s*,\s*kit:\s*(\d+)\s*\}/.exec(src);
if (!m) {
  console.log("prune-build: não achei SITE_LOGO em kits.jsx; nada foi tirado do build.");
  process.exit(0);
}
const [, v, kit] = m;
const nn = String(kit).padStart(2, "0");
const keep = ["site", "tab"].flatMap((what) => ["dark", "light"].map((on) => path.join("kits", `v${v}`, "png", `${what}-${nn}-${on}.png`)));
const missing = keep.filter((f) => !fs.existsSync(path.join(build, f)));
if (missing.length) {
  console.log("prune-build: faltam arquivos do logo do site no build; nada foi tirado.", missing);
  process.exit(0);
}

const saved = keep.map((f) => [f, fs.readFileSync(path.join(build, f))]);
const size = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(path.join(dir, e.name)) : fs.statSync(path.join(dir, e.name)).size), 0) : 0);
const before = size(kits) + size(path.join(build, "design"));
fs.rmSync(kits, { recursive: true, force: true });
fs.rmSync(path.join(build, "design"), { recursive: true, force: true });
saved.forEach(([f, data]) => {
  fs.mkdirSync(path.dirname(path.join(build, f)), { recursive: true });
  fs.writeFileSync(path.join(build, f), data);
});
console.log(`prune-build: catálogo de trabalho fora do site publicado (${(before / 1048576).toFixed(0)} MB a menos); ficaram os ${keep.length} arquivos do logo do site (leva ${v}, nº ${kit}).`);
