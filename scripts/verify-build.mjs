import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const publicDir = path.join(root, "public");

let failures = 0;

function fail(message) {
  console.error(`FAIL: ${message}`);
  failures += 1;
}

function pass(message) {
  console.log(`PASS: ${message}`);
}

function walkFiles(dir, predicate, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, predicate, results);
    } else if (predicate(full)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Verify expected routes exist in out/
const expectedHtmlFiles = [
  "index.html",
  "en/index.html",
  "en/employers/index.html",
  "en/job-seekers/index.html",
  "en/about/index.html",
  "en/office/index.html",
  "en/articles/index.html",
  "en/contact/index.html",
  "id/index.html",
  "id/employers/index.html",
  "id/job-seekers/index.html",
  "id/about/index.html",
  "id/office/index.html",
  "id/articles/index.html",
  "id/contact/index.html",
];

for (const rel of expectedHtmlFiles) {
  const full = path.join(outDir, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing exported HTML file: out/${rel}`);
    continue;
  }

  const html = fs.readFileSync(full, "utf8");
  const expectedLang = rel.startsWith("en/") ? "en" : "id";

  if (!html.includes(`<html lang="${expectedLang}">`)) {
    fail(`out/${rel} missing <html lang="${expectedLang}">`);
  }
  if (!/<title>[^<]+<\/title>/.test(html)) {
    fail(`out/${rel} missing <title>`);
  }
  if (!/<meta name="description" content="[^"]+"/.test(html)) {
    fail(`out/${rel} missing meta description`);
  }
  if (!/<link rel="canonical" href="[^"]+"/.test(html)) {
    fail(`out/${rel} missing canonical link`);
  }
  for (const altLang of ["en", "id", "x-default"]) {
    const re = new RegExp(`<link rel="alternate" hrefLang="${altLang}" href="[^"]+"`, "i");
    if (!re.test(html)) {
      fail(`out/${rel} missing hreflang="${altLang}"`);
    }
  }

  const h1Matches = html.match(/<h1[\s>]/g) || [];
  if (h1Matches.length !== 1) {
    fail(`out/${rel} has ${h1Matches.length} <h1> tags (expected 1)`);
  }

  // 2. Parse every JSON-LD script block
  const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let ldCount = 0;
  let match;
  while ((match = ldRe.exec(html)) !== null) {
    ldCount += 1;
    try {
      const parsed = JSON.parse(match[1]);
      if (!parsed["@context"] || !parsed["@type"]) {
        fail(`out/${rel} JSON-LD #${ldCount} missing @context or @type`);
      }
    } catch (error) {
      fail(`out/${rel} JSON-LD #${ldCount} invalid JSON: ${error.message}`);
    }
  }
  if (ldCount === 0) {
    fail(`out/${rel} has no JSON-LD script`);
  }
}

for (const metaFile of ["sitemap.xml", "robots.txt"]) {
  if (!fs.existsSync(path.join(outDir, metaFile))) {
    fail(`Missing out/${metaFile}`);
  }
}

// 2b. Verify out/index.html is the Indonesian homepage and /id/ canonical points to /
const rootHtmlPath = path.join(outDir, "index.html");
if (fs.existsSync(rootHtmlPath)) {
  const rootHtml = fs.readFileSync(rootHtmlPath, "utf8");
  if (!rootHtml.includes('<html lang="id">')) {
    fail('out/index.html missing <html lang="id">');
  }
  if (!/<h1[^>]*>[^<]*Pekerja Indonesia/.test(rootHtml)) {
    fail('out/index.html missing Indonesian home <h1> text ("Pekerja Indonesia")');
  }
  if (!rootHtml.includes("site-header")) {
    fail("out/index.html missing site-header navbar");
  }
  if (rootHtml.includes("root-landing") || rootHtml.includes("root-card")) {
    fail("out/index.html still contains old chooser markup (root-landing/root-card)");
  }
  const rootCanonicalMatch = rootHtml.match(/<link rel="canonical" href="([^"]+)"/);
  const rootCanonical = rootCanonicalMatch ? rootCanonicalMatch[1] : "";
  if (!rootCanonical.endsWith("/") || rootCanonical.endsWith("/id/")) {
    fail(`out/index.html canonical should end with / (not /id/), got: ${rootCanonical}`);
  }
}

const idHtmlPath = path.join(outDir, "id/index.html");
if (fs.existsSync(idHtmlPath)) {
  const idHtml = fs.readFileSync(idHtmlPath, "utf8");
  const idCanonicalMatch = idHtml.match(/<link rel="canonical" href="([^"]+)"/);
  const idCanonical = idCanonicalMatch ? idCanonicalMatch[1] : "";
  if (!idCanonical.endsWith("/") || idCanonical.endsWith("/id/")) {
    fail(`out/id/index.html canonical should end with / (not /id/), got: ${idCanonical}`);
  }
}

if (failures === 0) {
  pass(
    `All ${expectedHtmlFiles.length} exported pages passed HTML lang, title, meta description, canonical, hreflang, single h1, JSON-LD, and root Indonesian homepage checks.`,
  );
}

// 3. Verify no image in public/ contains EXIF, XMP, or GPS metadata
function hasJpegExifOrXmp(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return false;
  let offset = 2;
  while (offset + 4 <= buf.length) {
    if (buf[offset] !== 0xff) break;
    const marker = buf[offset + 1];
    if (marker === 0xda || marker === 0xd9) break; // SOS or EOI
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(offset + 2);
    if (segLen < 2 || offset + 2 + segLen > buf.length) break;
    if (marker === 0xe1) {
      const payload = buf.subarray(offset + 4, offset + 2 + segLen);
      const header = payload.subarray(0, 29).toString("latin1");
      if (header.startsWith("Exif\0\0") || header.includes("ns.adobe.com/xap")) {
        return true;
      }
    }
    offset += 2 + segLen;
  }
  return false;
}

function hasWebpExifOrXmp(buf) {
  if (buf.length < 12) return false;
  if (buf.subarray(0, 4).toString("ascii") !== "RIFF") return false;
  if (buf.subarray(8, 12).toString("ascii") !== "WEBP") return false;
  let offset = 12;
  while (offset + 8 <= buf.length) {
    const fourcc = buf.subarray(offset, offset + 4).toString("ascii");
    const size = buf.readUInt32LE(offset + 4);
    if (fourcc === "EXIF" || fourcc === "XMP ") {
      return true;
    }
    offset += 8 + size + (size % 2);
  }
  return false;
}

function hasPngExifOrXmp(buf) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 8 || !buf.subarray(0, 8).equals(sig)) return false;
  let offset = 8;
  while (offset + 12 <= buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString("ascii");
    if (type === "eXIf") return true;
    if (type === "iTXt" || type === "tEXt" || type === "zTXt") {
      const chunk = buf.subarray(offset + 8, offset + 8 + len).toString("latin1");
      if (chunk.includes("XML:com.adobe.xmp") || chunk.includes("Exif")) {
        return true;
      }
    }
    offset += 12 + len;
  }
  return false;
}

const imageFiles = walkFiles(publicDir, (file) =>
  /\.(jpg|jpeg|webp|png)$/i.test(file),
);
let exifHits = 0;

for (const imgPath of imageFiles) {
  const buf = fs.readFileSync(imgPath);
  const ext = path.extname(imgPath).toLowerCase();
  let flagged = false;
  if (ext === ".jpg" || ext === ".jpeg") {
    flagged = hasJpegExifOrXmp(buf);
  } else if (ext === ".webp") {
    flagged = hasWebpExifOrXmp(buf);
  } else if (ext === ".png") {
    flagged = hasPngExifOrXmp(buf);
  }
  if (flagged) {
    fail(`EXIF/XMP metadata detected in ${path.relative(root, imgPath)}`);
    exifHits += 1;
  }
}

if (exifHits === 0) {
  pass(
    `Checked ${imageFiles.length} binary image files in public/ (JPG/WebP/PNG headers): zero EXIF, XMP, or GPS chunks found.`,
  );
}

if (failures > 0) {
  process.exit(1);
}
