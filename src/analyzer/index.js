import stylelint from "stylelint";
import fs from "fs";
import path from "path";

const cssFile = path.resolve("test.scss");

async function analyzeCSS() {
  try {
    const cssCode = fs.readFileSync(cssFile, "utf-8");

    const result = await stylelint.lint({
      code: cssCode,
      codeFilename: cssFile,
      configFile: ".stylelintrc.json",
    });

    if (result.errored) {
      console.log("❌ Se encontraron errores en el CSS:");
      result.results[0].warnings.forEach((warn) => {
        console.log(`  → [${warn.severity}] ${warn.text} (línea ${warn.line})`);
      });
    } else {
      console.log("✅ El archivo cumple con todas las reglas de estilo.");
    }
  } catch (error) {
    console.error("Error al analizar el archivo CSS:", error.message);
  }
}

analyzeCSS();