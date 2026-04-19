const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
function safe(command, fallback = "") {
    try {
        return execSync(command, { stdio: ["pipe", "pipe", "ignore"] }).toString().trim();
    } catch {
        return fallback;
    }
}
const gitCommit = safe("git rev-parse --short HEAD", "no-git");
const gitBranch = safe("git rev-parse --abbrev-ref HEAD", "unknown");
const gitMessage = safe('git log -1 --pretty=%s', "No commit message");
const gitCommitCount = safe("git rev-list --count HEAD", "0");
const builtAt = new Date().toISOString();
const label = `v1.${gitCommitCount}.${gitCommit}`;
const fileContents = `export const BUILD_VERSION = {\n  label: "${label}",\n  gitBranch: "${gitBranch}",\n  gitCommit: "${gitCommit}",\n  gitMessage: ${JSON.stringify(gitMessage)},\n  gitCommitCount: ${Number(gitCommitCount)},\n  builtAt: "${builtAt}",\n};\n`;
const outputPath = path.join(process.cwd(), "src", "config", "version.generated.ts");
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, fileContents);
console.log(`Generated version file: ${label}`);
