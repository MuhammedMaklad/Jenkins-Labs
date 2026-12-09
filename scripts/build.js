const fs = require("fs");

fs.mkdirSync("dist", { recursive: true });

fs.copyFileSync("src/calculator.js", "dist/calculator.js");

console.log("Build completed successfully.");
