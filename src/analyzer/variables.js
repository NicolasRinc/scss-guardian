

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
