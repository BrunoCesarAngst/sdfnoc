#!/usr/bin/env node

const { execSync } = require("child_process");
const path = require("path");

console.log("🧪 Testando gates de CI/CD...\n");

let allPassed = true;

// Gate 1: guard:cycles
console.log("1️⃣  Testando guard:cycles (detecção de ciclos)...");
try {
  execSync("pnpm dlx madge packages --circular --fail", { stdio: "inherit", cwd: process.cwd() });
  console.log("   ✅ OK - Sem ciclos de dependências\n");
} catch (error) {
  console.error("   ❌ ERRO - Ciclos encontrados!\n");
  allPassed = false;
}

// Gate 2: guard:tokens (classes proibidas)
console.log("2️⃣  Testando guard:tokens (classes proibidas)...");
try {
  // Verificar se ripgrep está disponível (rg)
  try {
    execSync("rg --version", { stdio: "ignore" });
    const result = execSync(
      'rg -n "(bg|text|border)-blue-\\d{2,3}" apps packages --hidden --glob "!**/node_modules/**" --glob "!**/dist/**" --glob "!**/.storybook-static/**" 2>&1',
      { encoding: "utf-8", cwd: process.cwd() }
    );
    if (result.trim()) {
      console.error("   ❌ ERRO - Classes blue-* encontradas!");
      console.error(result);
      allPassed = false;
    } else {
      console.log("   ✅ OK - Sem classes blue-* proibidas");
    }
  } catch (error) {
    // Se rg não estiver disponível, usar grep como fallback
    console.log("   ⚠️  ripgrep não disponível, usando grep...");
    const fs = require("fs");
    const { glob } = require("glob");

    const files = glob.sync("{apps,packages}/**/*.{ts,vue,js}", {
      ignore: ["**/node_modules/**", "**/dist/**", "**/.storybook-static/**"],
    });

    const pattern = /(bg|text|border)-blue-\d{2,3}/;
    let found = false;

    for (const file of files) {
      const content = fs.readFileSync(file, "utf-8");
      if (pattern.test(content)) {
        console.error(`   ❌ ERRO - Classes blue-* encontradas em: ${file}`);
        found = true;
        allPassed = false;
      }
    }

    if (!found) {
      console.log("   ✅ OK - Sem classes blue-* proibidas");
    }
  }
} catch (error) {
  console.error("   ❌ ERRO ao verificar classes proibidas:", error.message);
  allPassed = false;
}

// Gate 3: guard:tokens (imports proibidos)
console.log("\n3️⃣  Testando guard:tokens (imports proibidos)...");
try {
  try {
    execSync("rg --version", { stdio: "ignore" });
    const result = execSync(
      'rg -n "from\\s+[\'\\"]tailwindcss/colors[\'\\"]" packages --hidden --glob "!**/node_modules/**" --glob "!**/dist/**" 2>&1',
      { encoding: "utf-8", cwd: process.cwd() }
    );
    if (result.trim()) {
      console.error("   ❌ ERRO - Imports de tailwindcss/colors encontrados!");
      console.error(result);
      allPassed = false;
    } else {
      console.log("   ✅ OK - Sem imports de paleta padrão");
    }
  } catch (error) {
    // Fallback para grep
    const fs = require("fs");
    const { glob } = require("glob");

    const files = glob.sync("packages/**/*.{ts,vue,js}", {
      ignore: ["**/node_modules/**", "**/dist/**"],
    });

    const pattern = /from\s+['"]tailwindcss\/colors['"]/;
    let found = false;

    for (const file of files) {
      const content = fs.readFileSync(file, "utf-8");
      if (pattern.test(content)) {
        console.error(`   ❌ ERRO - Import proibido encontrado em: ${file}`);
        found = true;
        allPassed = false;
      }
    }

    if (!found) {
      console.log("   ✅ OK - Sem imports de paleta padrão");
    }
  }
} catch (error) {
  console.error("   ❌ ERRO ao verificar imports proibidos:", error.message);
  allPassed = false;
}

// Gate 4: guard:preset-tones
console.log("\n4️⃣  Testando guard:preset-tones (validação de tons)...");
try {
  execSync("node scripts/validate-preset-tones.cjs", { stdio: "inherit", cwd: process.cwd() });
  console.log("   ✅ OK - Estrutura do preset validada\n");
} catch (error) {
  console.error("   ❌ ERRO - Validação do preset falhou!\n");
  allPassed = false;
}

console.log("\n" + "=".repeat(50));
if (allPassed) {
  console.log("✅ Todos os gates passaram!");
  process.exit(0);
} else {
  console.log("❌ Alguns gates falharam. Corrija os problemas antes de fazer commit.");
  process.exit(1);
}
