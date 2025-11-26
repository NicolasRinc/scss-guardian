import stylelint from "stylelint";
import fs from "fs";
import path from "path";
import { runVariableScanByProperty } from "./variables.js";

const cssFile = path.resolve("test.scss");

const cssCode = fs.readFileSync(cssFile, "utf-8");

async function analyzeCSS() {
  try {
    const css = fs.readFileSync(cssFile, "utf-8");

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

    runVariableScanByProperty(css);

  } catch (error) {
    console.error("Error:", error.message);
  }
}

analyzeCSS(cssFile);

