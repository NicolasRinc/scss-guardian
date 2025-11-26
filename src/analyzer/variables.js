import fs from "fs";


/*
export function extractRepeatedValues(cssCode) {
  const valueRegex = /:\s*([^;]+);/g;
  const values = {};

  let match;
  while ((match = valueRegex.exec(cssCode)) !== null) {
    const value = match[1].trim();

    const trivial = ["0", "none", "auto", "initial", "inherit", "flex", "center", "unset", "1px", "0px", "100%"];
    if (trivial.includes(value)) continue;

    values[value] = (values[value] || 0) + 1;
  }

  return values;
}

export function filterForVariableCandidates(values, threshold = 3) {
  return Object.entries(values)
    .filter(([value, count]) => count >= threshold)
    .map(([value, count]) => ({ value, count }));
}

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
*/


const ignoredValues = [
  "0",
  "0px",
  "1px",
  "auto",
  "none",
  "initial",
  "inherit",
  "unset",
  "100%",
  "flex",
  "center",
];

const ignoredProperties = [
  "z-index",
  "line-height",
  "gap"
];

function isNumericValue(value) {
  return /\d/.test(value);
}

function isColorValue(value) {
  return (
    /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ||
    /^rgb/.test(value) ||
    /^hsl/.test(value)
  );
}

export function extractRepeatedByProperty(cssCode) {
  const regex = /([a-zA-Z\-]+)\s*:\s*([^;]+);/g;
  const map = {};

  let match;
  while ((match = regex.exec(cssCode)) !== null) {
    const property = match[1].trim();
    const value = match[2].trim();

 
    if (ignoredProperties.includes(property)) continue;

    if (ignoredValues.includes(value)) continue;

    if (!isNumericValue(value) && !isColorValue(value)) continue;

    const key = `${property}:::${value}`;
    map[key] = (map[key] || 0) + 1;
  }

  return map;
}
export function filterRepeatedByProperty(map, min = 3) {
  const result = [];

  for (const key in map) {
    if (map[key] >= min) {
      const [property, value] = key.split(":::");
      result.push({
        property,
        value,
        count: map[key],
      });
    }
  }

  return result;
}

export function runVariableScanByProperty(cssCode) {
  const map = extractRepeatedByProperty(cssCode);
  const repeated = filterRepeatedByProperty(map);

  if (!repeated.length) {
    console.log("\nNo hay valores repetidos suficientes para convertir en variables.\n");
    return;
  }

  console.log("\n Valores candidatos a variables (>=3 repeticiones EN LA MISMA PROPIEDAD):\n");

  repeated.forEach((item) => {
    console.log(
      `  • Propiedad: "${item.property}" → Valor: "${item.value}" (${item.count} apariciones)`
    );
  });

  console.log("");
}
