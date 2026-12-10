import {
  cpSync,
  existsSync,
  rmSync,
  mkdirSync,
  writeFileSync,
  readdirSync,
  statSync,
  readFileSync,
} from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const nextDir = join(root, ".next");
const outDir = join(root, "out");
const distDir = join(root, "dist");

function folderStats(dir) {
  let files = 0;
  let bytes = 0;

  function walk(current) {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        files += 1;
        bytes += statSync(full).size;
      }
    }
  }

  if (existsSync(dir)) walk(dir);
  return { files, bytes };
}

function safeRemove(dir) {
  if (!existsSync(dir)) return;
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      return;
    } catch (error) {
      if (attempt === 5) throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500 * attempt);
    }
  }
}

console.log("→ Limpando artefatos antigos...");
for (const dir of [nextDir, outDir, distDir]) {
  safeRemove(dir);
}

console.log("→ Build estático completo (output: export)...");
const result = spawnSync(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["next", "build"],
  {
    cwd: root,
    stdio: "inherit",
    shell: true,
  },
);

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

if (!existsSync(outDir)) {
  console.error("Falha: pasta out/ não foi gerada.");
  process.exit(1);
}

mkdirSync(distDir, { recursive: true });
cpSync(outDir, distDir, { recursive: true });

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const stats = folderStats(distDir);

const info = {
  name: pkg.name,
  version: pkg.version,
  generatedAt: new Date().toISOString(),
  mode: "static-export",
  destination: "dist/",
  files: stats.files,
  sizeBytes: stats.bytes,
  sizeMB: Number((stats.bytes / (1024 * 1024)).toFixed(2)),
  howToRun: [
    "npx serve dist",
    "ou qualquer hospedagem estática apontando para dist/",
  ],
  includes: [
    "HTML/CSS/JS estático",
    "Todas as páginas institucionais",
    "Catálogo completo pré-renderizado",
    "Mídias públicas",
    "sitemap.xml e robots.txt",
  ],
};

writeFileSync(join(distDir, "build-info.json"), JSON.stringify(info, null, 2));
writeFileSync(
  join(distDir, "README-DIST.md"),
  `# SOS Mangueiras — site estático

Gerado em: ${info.generatedAt}
Modo: static-export
Arquivos: ${info.files}
Tamanho: ${info.sizeMB} MB

## Como servir

\`\`\`bash
npx serve dist
\`\`\`

Ou publique a pasta \`dist/\` em qualquer hospedagem estática (Vercel, Netlify, S3, etc.).
`,
);

console.log("✓ Build estático completo em dist/");
console.log(`  Arquivos: ${info.files}`);
console.log(`  Tamanho: ${info.sizeMB} MB`);
