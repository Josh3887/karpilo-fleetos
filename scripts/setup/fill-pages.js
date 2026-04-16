const fs = require("fs");
const path = require("path");

const appDir = path.join(process.cwd(), "src", "app");

function toTitle(routePath) {
  return routePath
    .replace(/\\/g, "/")
    .replace(/^src\/app/, "")
    .replace(/\/page\.tsx$/, "")
    .replace(/\(public\)\//g, "")
    .replace(/\[tenantSlug\]/g, ":tenantSlug")
    .replace(/^\//, "")
    .split("/")
    .filter(Boolean)
    .map((part) =>
      part
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (m) => m.toUpperCase())
    )
    .join(" / ") || "Home";
}

function pageTemplate(routePath) {
  const title = toTitle(routePath);

  return `export default function Page() {
  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>${title}</h1>
      <p>Route: /${routePath
        .replace(/\\/g, "/")
        .replace(/^src\/app\//, "")
        .replace(/\/page\.tsx$/, "")
        .replace(/$begin:math:text$public$end:math:text$\//g, "")}</p>
      <p>This is a scaffold page for navigation and structure testing.</p>
    </div>
  );
}
`;
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.isFile() && entry.name === "page.tsx") {
      files.push(full);
    }
  }
  return files;
}

const pages = walk(appDir);

for (const file of pages) {
  const rel = path.relative(process.cwd(), file);
  const content = fs.readFileSync(file, "utf8").trim();

  const isBroken =
    !content ||
    !content.includes("export default") ||
    (!content.includes("return (") && !content.includes("return("));

  if (isBroken) {
    fs.writeFileSync(file, pageTemplate(rel), "utf8");
    console.log(`Filled: ${rel}`);
  } else {
    console.log(`Skipped: ${rel}`);
  }
}

console.log("Done.");