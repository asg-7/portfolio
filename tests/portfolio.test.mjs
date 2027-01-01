import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const routeFiles = [
  "index.html", "about/index.html", "resume/index.html", "connect/index.html", "contact/index.html",
  "projects/index.html", "projects/pujoatlas/index.html", "projects/ghosttrail/index.html",
  "projects/commitarchaeology/index.html", "projects/salary-predictor/index.html",
  "projects/predictive-maintenance/index.html", "experience/index.html", "certificates/index.html", "accomplishments/index.html",
];

test("every required route has a direct-load HTML file and one H1", async () => {
  for (const route of routeFiles) {
    const html = await readFile(path.join(root, route), "utf8");
    assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, `${route} should contain exactly one H1`);
  }
});

test("home picker has exactly the four fixed destinations", async () => {
  const html = await readFile(path.join(root, "index.html"), "utf8");
  const cards = [...html.matchAll(/class="pick-card" href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(cards, ["projects/", "experience/", "certificates/", "accomplishments/"]);
});

test("shared shell uses Home, About, Resume and Connect", async () => {
  for (const route of routeFiles) {
    const html = await readFile(path.join(root, route), "utf8");
    const nav = html.match(/<nav class="primary-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
    for (const label of ["Home", "About", "Resume", "Connect"]) assert.match(nav, new RegExp(`>${label}<`), `${route} missing ${label}`);
    assert.doesNotMatch(nav, />Projects<|>Certificates<|>Contact</);
  }
});

test("production pages have no certificate placeholders or editorial scaffolding", async () => {
  const phrases = /certificate slot|add image or verification|calls for proof|blueprint notes|link to profile for view|specific graduation date not supplied|coming soon/i;
  for (const route of routeFiles) assert.doesNotMatch(await readFile(path.join(root, route), "utf8"), phrases, route);
});

test("palette literals are neutral and supplied look-for art is grayscale", async () => {
  for (const file of ["styles.css", "src/contact/volvelle.css"]) {
    const text = await readFile(path.join(root, file), "utf8");
    for (const color of text.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []) {
      let hex = color.slice(1);
      if (hex.length === 3 || hex.length === 4) hex = [...hex.slice(0, 3)].map((v) => v + v).join("");
      if (hex.length === 8) hex = hex.slice(0, 6);
      assert.equal(hex.slice(0, 2), hex.slice(2, 4), `${file} has colored value ${color}`);
      assert.equal(hex.slice(2, 4), hex.slice(4, 6), `${file} has colored value ${color}`);
    }
  }
  for (const name of ["zero.jpg", "two.jpg", "three.jpg"]) {
    const bytes = await readFile(path.join(root, "assets/look-for", name));
    assert.ok(bytes.length > 1000, `${name} is missing or empty`);
  }
});

test("Volvelle retains all 11 source modules and exact destination order", async () => {
  const modules = ["src/components/motion/volvelle.tsx", "src/components/motion/volvelle/icons.ts", "src/components/motion/volvelle/styles.ts", "src/components/motion/volvelle/wheel.ts", "src/lib/hooks/use-dismiss.ts", "src/lib/hooks/use-hover-capable.ts", "src/lib/i18n.tsx", "src/lib/utils.ts", "src/components/motion/volvelle/geometry.ts", "src/lib/spring.ts", "src/lib/layers.ts"];
  for (const file of modules) await access(path.join(root, file));
  const entry = await readFile(path.join(root, "src/contact/main.tsx"), "utf8");
  const ids = [...entry.matchAll(/id: "(mail|linkedin|instagram|github)"/g)].map((match) => match[1]);
  assert.deepEqual(ids, ["mail", "linkedin", "instagram", "github"]);
  assert.match(entry, /LET'S CONNECT/);
  assert.match(await readFile(path.join(root, "LICENSE.beUI"), "utf8"), /Copyright \(c\) 2026 Saurabh Chauhan/);
});

test("all production route files are copied into the build output", async () => {
  await access(path.join(root, "dist"));
  for (const route of routeFiles) await access(path.join(root, "dist", route));
  await access(path.join(root, "dist", "Anubhav_Sengupta_Technical_Resume.pdf"));
  await access(path.join(root, "dist", "assets/look-for/zero.jpg"));
});

test("local links resolve to a file or directory in the repository", async () => {
  for (const route of routeFiles) {
    const file = path.join(root, route);
    const html = await readFile(file, "utf8");
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|tel:|#|data:)/i.test(href)) continue;
      const target = fileURLToPath(new URL(href, pathToFileURL(file)));
      try {
        const result = await stat(target);
        if (result.isDirectory()) await access(path.join(target, "index.html"));
      } catch {
        assert.fail(`${route} has an unresolved local link: ${href}`);
      }
    }
  }
});
