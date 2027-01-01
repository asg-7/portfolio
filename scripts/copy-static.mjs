import { cp, copyFile, mkdir } from "node:fs/promises";
import path from "node:path";

await mkdir("dist", { recursive: true });
await copyFile("site.js", path.join("dist", "site.js"));
await copyFile("Anubhav_Sengupta_Technical_Resume.pdf", path.join("dist", "Anubhav_Sengupta_Technical_Resume.pdf"));
await copyFile(".nojekyll", path.join("dist", ".nojekyll"));
await cp("assets", path.join("dist", "assets"), { recursive: true });
