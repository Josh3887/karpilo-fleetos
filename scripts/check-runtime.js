const semver = require("semver");

const requiredNode = ">=24.15.0 <25.0.0";
const requiredNpm = "11.12.1";

// Normalize Node version
const currentNode = semver.clean(process.version);

if (!currentNode || !semver.satisfies(currentNode, requiredNode)) {
    console.error(`❌ Node version mismatch.\nRequired: ${requiredNode}\nFound: ${currentNode}`);
    process.exit(1);
}

// Extract npm version
const npmVersionMatch = process.env.npm_config_user_agent?.match(/npm\/([0-9.]+)/);
const currentNpm = npmVersionMatch ? npmVersionMatch[1] : null;

if (!currentNpm || !semver.eq(currentNpm, requiredNpm)) {
    console.error(`❌ npm version mismatch.\nRequired: ${requiredNpm}\nFound: ${currentNpm}`);
    process.exit(1);
}