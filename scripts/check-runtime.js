const requiredNodeMajor = 24;
const requiredNodeMinorMin = 15;
const requiredNpm = "11.12.1";

function fail(message) {
    console.error(`❌ ${message}`);
    process.exit(1);
}

const nodeVersion = process.versions.node;
const [nodeMajor, nodeMinor] = nodeVersion.split(".").map(Number);

if (
    Number.isNaN(nodeMajor) ||
    Number.isNaN(nodeMinor) ||
    nodeMajor !== requiredNodeMajor ||
    nodeMinor < requiredNodeMinorMin
) {
    fail(`Node version mismatch.\nRequired: >=24.15.0 <25.0.0\nFound: ${nodeVersion}`);
}

const npmVersionMatch = process.env.npm_config_user_agent?.match(/npm\/([0-9.]+)/);
const currentNpm = npmVersionMatch ? npmVersionMatch[1] : null;

if (!currentNpm) {
    fail("Unable to determine npm version.");
}

if (currentNpm !== requiredNpm) {
    fail(`npm version mismatch.\nRequired: ${requiredNpm}\nFound: ${currentNpm}`);
}