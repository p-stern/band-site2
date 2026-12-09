import { mkdir, writeFile, readFile } from "node:fs/promises";
import { dirname } from "node:path";
const assets = {
  "images/band.jpg": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/uX8wHB4OjMmvySLAzTen7/band-l_wJjEBO.jpg",
  "images/hands.png": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/z-WtNUv3A6re4Ipspm2h4/generated-a6WlPLOm.png",
  "images/bass.webp": "https://assets.macaly-user-data.dev/d3th9bu7qhkdp5uvf9bco9qp/e1cvjt3i24scso5j9osqem6n/kkbpI25o2eeg8IBqCZQOR.webp",
  "images/acoustic.png": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/zOiWXsu1x7EMHlCAVTBRj/generated-JBw_a_Yc.png",
  "images/water.jpg": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/HQkmc66-9opz3fkk7rhmT/h1-ZRmzT3p_.jpg",
  "images/studio.jpg": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/XWlbcVMg-1n4MtiQTtODl/h2b-uAZeps8L.jpg",
  "images/stageLive.jpg": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/OIla6ZazGnL4ioyBwK_7C/h3b-143n2Qdh.jpg",
  "images/liveSet.jpg": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/xNS4tkC30zXTy6Xd9Weh4/h5-gHe8jXF8.jpg",
  "images/stage.png": "https://assets.macaly-user-data.dev/okbccwymoeny84lvic16cffo/e1cvjt3i24scso5j9osqem6n/S9XE5F5VHr0Wmlvmb-2D2/generated-HdYpRk7Q.png",
  "video/sample1-compressed.mp4": "https://theterribleoperation.onrender.com/video/sample1-compressed.mp4",
  "video/mannsfate2025-10-25-compressed.mp4": "https://theterribleoperation.onrender.com/video/mannsfate2025-10-25-compressed.mp4"
};
let source = await readFile("src/App.jsx", "utf8");
let failed = false;
for (const [path,url] of Object.entries(assets)) {
 try { const r = await fetch(url); if (!r.ok) throw new Error(`HTTP ${r.status}`); const type=r.headers.get("content-type") || ""; if (type.includes("text/html")) throw new Error("Unexpected HTML"); await mkdir(dirname(`public/${path}`), {recursive:true}); await writeFile(`public/${path}`, Buffer.from(await r.arrayBuffer())); source=source.replaceAll(url,`/${path}`); console.log(`Saved ${path}`); } catch(e) { failed=true; console.error(`${path}: ${e.message}`); }
}
await writeFile("src/App.jsx",source); if(failed) process.exitCode=1;
