const fs = require("fs");
const path = require("path");

const presetPath = path.join(process.cwd(), "packages/tokens/tailwind.preset.js");

// Importar o preset (usando require para .js)
const preset = require(presetPath).default;
const colors = preset?.theme?.extend?.colors || {};
const tones = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const required = ["brand", "primary", "success", "warning", "danger", "error", "info", "gray"];
const missing = [];

for (const name of required) {
  if (!colors[name]) {
    missing.push(`Missing color: ${name}`);
    continue;
  }
  for (const tone of tones) {
    if (!(tone in colors[name])) {
      // info, success e warning não têm 400, isso é esperado
      if ((name === "info" || name === "success" || name === "warning") && tone === 400) continue;
      missing.push(`Missing tone: ${name}-${tone}`);
    }
  }
}

// Validar que info NÃO tem 400
if (colors.info && colors.info[400]) {
  console.error("❌ ERRO: info não deve ter tom 400!");
  process.exit(1);
}

if (missing.length > 0) {
  console.error("❌ ERRO: Tons faltando:", missing);
  process.exit(1);
}

console.log("✅ OK - Todos os tons necessários estão presentes");
