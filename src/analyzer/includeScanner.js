
import fs from "fs";

const includeRegex = /@include\s+resolutions\s*\.?\s*(tablet|mobile)\b/i;


function extractSimpleSelector(selectorPart) {
  if (!selectorPart) return null;
  selectorPart = selectorPart.replace(/\/\*.*?\*\//g, "").trim();
  const chunks = selectorPart.split(/,|\s+>\s+|\s+\+\s+|\s+~\s+|\s+/).filter(Boolean);
  if (chunks.length === 0) return null;
  let token = chunks[chunks.length - 1].trim();


  if (token.includes(":") || token.includes("::") || token.includes("[")) return token; 

  
  token = token.replace(/\s+$/, "").replace(/^\s+/, "");

  return token;
}

function isValidMain(selector) {
  if (!selector) return false;
  return selector.startsWith(".") || selector.startsWith("&_") || selector.startsWith("&__");
}

function isForbidden(selector) {
  if (!selector) return false;
  if (selector.startsWith("&-") || selector.startsWith("&--")) return true;
  if (/^[a-zA-Z][\w-]*$/.test(selector)) return true; 
  if (selector.includes(":") || selector.includes("::")) return true;
  return false;
}

export function scanIncludes(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const lines = text.split(/\r?\n/);

  const stack = [];
  const errors = [];

  let depth = 0;

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNumber = idx + 1;
    const line = lines[idx];

    const opensInLine = (line.match(/{/g) || []).length;
    const closesInLine = (line.match(/}/g) || []).length;

    const beforeBrace = line.split("{")[0];

    const isIncludeBlockStart = /^\s*@include\b/i.test(line) && line.includes("{");

    const looksLikeSelectorStart = line.includes("{") && !/^\s*@/.test(beforeBrace);

    if (looksLikeSelectorStart && !isIncludeBlockStart) {

      const token = extractSimpleSelector(beforeBrace);
      const startDepth = depth + opensInLine;
      const isMain = isValidMain(token);
      const forb = isForbidden(token);

      stack.push({
        type: "selector",
        selector: token || beforeBrace,
        lineStart: lineNumber,
        isMain,
        isForbidden: forb,
        depthAtOpen: startDepth,
      });

    }

    if (isIncludeBlockStart) {
      const startDepth = depth + opensInLine;
      stack.push({
        type: "include-block",
        depthAtOpen: startDepth
      });
    }

    const noComments = line.replace(/\/\/.*$/g, "").replace(/\/\*.*\*\/\s*$/g, "");
    const incMatch = noComments.match(includeRegex);
    if (incMatch) {
      const bp = incMatch[1].toLowerCase();

      let nearestSelector = null;
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].type === "selector") {
          nearestSelector = stack[i];
          break;
        }
      }

      if (!nearestSelector) {
        console.log(`⚪ INCLUDE fuera de bloque: ${bp} (L:${lineNumber})`);
      } else {
        if (nearestSelector.isForbidden) {
          let parentValid = null;
          for (let j = stack.length - 1; j >= 0; j--) {
            if (stack[j].type === "selector" && stack[j].isMain && !stack[j].isForbidden) {
              parentValid = stack[j];
              break;
            }
          }

          errors.push({
            type: "deep-include",
            line: lineNumber,
            breakpoint: bp,
            message: `El @include "${bp}" está dentro del sub-bloque "${nearestSelector.selector}" (L:${nearestSelector.lineStart}). Moverlo al bloque padre ${parentValid ? `"${parentValid.selector}" (L:${parentValid.lineStart})` : "(no se encontró padre válido)"}`
          });
        } else {
          nearestSelector.includes = nearestSelector.includes || [];
          nearestSelector.includes.push({ breakpoint: bp, line: lineNumber });
        }
      }
    }

    const newDepth = depth + opensInLine - closesInLine;

    while (stack.length > 0 && stack[stack.length - 1].depthAtOpen > newDepth) {
      const closed = stack.pop();
      if (closed.type === "selector") {
        const sel = closed;
        if (sel.isMain && sel.includes && sel.includes.length > 0) {
          
          const counts = {};
          sel.includes.forEach((it) => (counts[it.breakpoint] = (counts[it.breakpoint] || 0) + 1));
          for (const [bp, c] of Object.entries(counts)) {
            if (c > 1) {
              errors.push({
                type: "duplicate-include",
                line: sel.lineStart,
                breakpoint: bp,
                message: `El bloque "${sel.selector}" (L:${sel.lineStart}) tiene ${c} includes "${bp}". Usar solo una vez.`
              });
            }
          }         
          const order = sel.includes.map((it) => (it.breakpoint === "tablet" ? 0 : 1));
          for (let k = 1; k < order.length; k++) {
            if (order[k] < order[k - 1]) {
              errors.push({
                type: "wrong-order",
                line: sel.lineStart,
                message: `El bloque "${sel.selector}" (L:${sel.lineStart}) tiene includes en orden incorrecto (deben ir tablet → mobile).`
              });
              break;
            }
          }
        }
      }
    }

    depth = newDepth;
  } 

  while (stack.length > 0) {
    const closed = stack.pop();
    if (closed.type === "selector") {
      const sel = closed;
      if (sel.isMain && sel.includes && sel.includes.length > 0) {
        // duplicados
        const counts = {};
        sel.includes.forEach((it) => (counts[it.breakpoint] = (counts[it.breakpoint] || 0) + 1));
        for (const [bp, c] of Object.entries(counts)) {
          if (c > 1) {
            errors.push({
              type: "duplicate-include",
              line: sel.lineStart,
              breakpoint: bp,
              message: `El bloque "${sel.selector}" (L:${sel.lineStart}) tiene ${c} includes "${bp}". Usar solo una vez.`
            });
          }
        }
        // orden
        const order = sel.includes.map((it) => (it.breakpoint === "tablet" ? 0 : 1));
        for (let k = 1; k < order.length; k++) {
          if (order[k] < order[k - 1]) {
            errors.push({
              type: "wrong-order",
              line: sel.lineStart,
              message: `El bloque "${sel.selector}" (L:${sel.lineStart}) tiene includes en orden incorrecto (deben ir tablet → mobile).`
            });
            break;
          }
        }
      }
    }
  }

  return errors;
}
