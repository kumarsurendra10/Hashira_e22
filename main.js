const fs = require("fs");


function decodeBase(value, base) {
  return parseInt(value, base);
}


function lagrangeInterpolation(points) {
  let secret = 0;

  for (let i = 0; i < points.length; i++) {
    const [xi, yi] = points[i];
    let term = yi;

    for (let j = 0; j < points.length; j++) {
      if (i !== j) {
        const [xj] = points[j];
        term *= (0 - xj) / (xi - xj);
      }
    }

    secret += term;
  }

  return Math.round(secret); 
}


function main() {
 
  if (process.argv.length < 3) {
    console.error("Usage: node main.js <jsonFile>");
    process.exit(1);
  }

  const fileName = process.argv[2];

  if (!fs.existsSync(fileName)) {
    console.error(`Error: File '${fileName}' not found.`);
    process.exit(1);
  }

  
  const rawData = fs.readFileSync(fileName, "utf8");
  const input = JSON.parse(rawData);

  const n = input.keys.n;
  const k = input.keys.k;

  let points = [];

 
  for (let key of Object.keys(input)) {
    if (key === "keys") continue;
    const x = parseInt(key);
    const base = parseInt(input[key].base);
    const value = input[key].value;
    const y = decodeBase(value, base);
    points.push([x, y]);
  }

  
  points.sort((a, b) => a[0] - b[0]);
  points = points.slice(0, k);

  const secret = lagrangeInterpolation(points);
  console.log(`Secret (c) from ${fileName}:`, secret);
}


main();
