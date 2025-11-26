import fs from "fs";
import { extractRepeatedValues, filterForVariableCandidates } from "./variables.js";

export function runVariableScan(filePath) {
  try {
    const cssCode = fs.readFileSync(filePath, "utf8");

    const counts = extractRepeatedValues(cssCode);
    const repeated = filterForVariableCandidates(counts);

    console.log("\n Análisis de posibles variables:");
    console.log(`Archivo: ${filePath}`);

    if (repeated.length === 0) {
      console.log("✔ No hay variables sugeridas (ningún valor se repite 3 o más veces).");
      return [];
    }

    console.log(" Valores candidatos a variables (>=3 apariciones):\n");

    repeated.forEach(({ value, count }) => {
      console.log(`  • "${value}" → ${count} apariciones`);
    });

    return repeated;

  } catch (err) {
    console.error("❌ Error al analizar el archivo:", err.message);
    return [];
  }
}