import stylelint from "stylelint";
import fs from "fs";
import path from "path";
import { runVariableScanByProperty } from "./variables.js";
import { scanIncludes } from "./includeScanner.js";

const cssFile = path.resolve("test3.scss");

async function analyzeCSS() {
  try {
    const css = fs.readFileSync(cssFile, "utf-8");
    const includeErrors = scanIncludes(cssFile);


    

    const result = await stylelint.lint({
      code: css,
      codeFilename: cssFile,
      configFile: ".stylelintrc.json",
    });

    if (result.errored) {
      console.log("❌ Se encontraron errores de Stylelint:");
      result.results[0].warnings.forEach((warn) => {
        console.log(`  → [${warn.severity}] ${warn.text} (línea ${warn.line})`);
      });
    } else {
      console.log("✅ El archivo cumple con todas las reglas de Stylelint.");
    }

    // Variables
    runVariableScanByProperty(css);

    // Includes
    console.log("\n📌 Análisis de @include:\n");

    if (includeErrors.length === 0) {
      console.log("✔ No hay problemas con los breakpoints.");
    } else {
      includeErrors.forEach(err => {
        console.log(`❌ [${err.type}] Línea ${err.line}: ${err.message}`);
      });
    }

  } catch (error) {
    console.error("Error:", error.message);
  }
}

analyzeCSS();
