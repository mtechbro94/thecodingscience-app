import "server-only";
import crypto from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, StandardFonts, degrees, rgb, type PDFFont, type PDFImage, type PDFPage, type RGB } from "pdf-lib";
import { COMPANY, SIGNATORIES } from "./certificate-config";

// Unambiguous alphabet (no 0/O, 1/I) for codes people may type in.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newCertificateCode(): string {
  const bytes = crypto.randomBytes(8);
  let s = "";
  for (const b of bytes) s += ALPHABET[b % ALPHABET.length];
  return `TCS-${s.slice(0, 4)}-${s.slice(4)}`;
}

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export type CertificateDetail = { label: string; value: string };

// Fonts, brand images and signatures. Bundled with the PDF route through
// outputFileTracingIncludes in next.config.ts.
const ASSETS = path.join(process.cwd(), "assets", "certificate");
const PUBLIC = path.join(process.cwd(), "public", "brand");

const hex = (h: string): RGB => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const C = {
  navy: hex("#0d1b4f"),
  ink: hex("#1b2340"),
  muted: hex("#4a5170"),
  paper: hex("#fdfbf4"),
  blue: hex("#1d3fd6"),
  edge: hex("#2a52d6"),
  gold: hex("#b8893a"),
  goldDark: hex("#8c6420"),
  red: hex("#e0262b"),
  white: rgb(1, 1, 1),
};

/** Signature images as data URLs for the web certificate (null when the file is missing). */
export async function signatureDataUrls(): Promise<(string | null)[]> {
  return Promise.all(
    SIGNATORIES.map(async (s) => {
      const bytes = await tryRead(path.join(ASSETS, "signatures", s.signature));
      return bytes ? `data:image/png;base64,${bytes.toString("base64")}` : null;
    }),
  );
}

async function tryRead(file: string) {
  try {
    return await readFile(file);
  } catch {
    return null;
  }
}

export async function renderCertificatePdf(
  c: { code: string; learnerName: string; courseTitle: string; issuedAt: Date },
  details: CertificateDetail[] = [],
): Promise<ArrayBuffer> {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  pdf.setTitle(`Certificate – ${c.courseTitle}`);
  pdf.setAuthor(COMPANY.legalName);

  const page = pdf.addPage([842, 595]); // A4 landscape
  const { width: W, height: H } = page.getSize();

  const font = async (file: string) => pdf.embedFont(await readFile(path.join(ASSETS, "fonts", file)), { subset: true });
  const F = {
    display: await font("CormorantGaramond-Bold.ttf"),
    serif: await font("CormorantGaramond-SemiBold.ttf"),
    italic: await font("CormorantGaramond-Italic.ttf"),
    script: await font("GreatVibes-Regular.ttf"),
    sans: await pdf.embedFont(StandardFonts.Helvetica),
    sansBold: await pdf.embedFont(StandardFonts.HelveticaBold),
  };

  const markBytes = await tryRead(path.join(PUBLIC, "logo-mark.png"));
  const mark = markBytes ? await pdf.embedPng(markBytes) : null;

  // ---- Frame ----------------------------------------------------------------
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.navy });
  page.drawRectangle({ x: 7, y: 7, width: W - 14, height: H - 14, borderColor: C.edge, borderWidth: 1.2 });
  page.drawRectangle({ x: 13, y: 13, width: W - 26, height: H - 26, color: C.paper });
  page.drawRectangle({ x: 26, y: 26, width: W - 52, height: H - 52, borderColor: C.gold, borderWidth: 1.6 });
  page.drawRectangle({ x: 31, y: 31, width: W - 62, height: H - 62, borderColor: C.gold, borderWidth: 0.5 });
  drawCorners(page, W, H);

  // Faint watermark of the logo mark behind the text.
  if (mark) {
    const h = 250;
    const w = (mark.width / mark.height) * h;
    page.drawImage(mark, { x: (W - w) / 2, y: 175, width: w, height: h, opacity: 0.05 });
  }

  // ---- Header: logo | THE / Coding / Science ----------------------------------
  drawBrandLockup(page, F, mark, W / 2, H - 92);

  // Standard PDF fonts only cover Latin-1, and the display fonts are Latin too.
  // To print names in Urdu/Hindi scripts, embed a Noto font for those scripts.
  const clean = (t: string) => t.replace(/[^\x20-\x7E\xA0-\xFF–—‘’“”·]/g, "").replace(/\s+/g, " ").trim();
  const text = (raw: string, x: number, y: number, size: number, f: PDFFont, color = C.ink) =>
    page.drawText(clean(raw), { x, y, size, font: f, color });
  const width = (raw: string, size: number, f: PDFFont) => f.widthOfTextAtSize(clean(raw), size);
  const center = (raw: string, y: number, size: number, f: PDFFont, color = C.ink, cx = W / 2) =>
    text(raw, cx - width(raw, size, f) / 2, y, size, f, color);
  const fit = (raw: string, max: number, f: PDFFont, maxWidth: number, min = 12) => {
    let size = max;
    while (width(raw, size, f) > maxWidth && size > min) size -= 1;
    return size;
  };
  const spaced = (raw: string, y: number, size: number, f: PDFFont, color: RGB, tracking: number, cx = W / 2) => {
    const chars = [...clean(raw)];
    const total = chars.reduce((s, ch) => s + f.widthOfTextAtSize(ch, size), 0) + tracking * (chars.length - 1);
    let x = cx - total / 2;
    for (const ch of chars) {
      page.drawText(ch, { x, y, size, font: f, color });
      x += f.widthOfTextAtSize(ch, size) + tracking;
    }
  };

  // ---- Title and recipient ----------------------------------------------------
  center("Certificate", H - 160, 60, F.display, C.navy);
  spaced("OF COURSE COMPLETION", H - 186, 11.5, F.sansBold, C.goldDark, 6.2);
  center("This is to certify that", H - 216, 17, F.italic, C.muted);

  const name = clean(c.learnerName) || "Learner";
  const nameSize = fit(name, 54, F.script, 560, 26);
  center(name, H - 268, nameSize, F.script, C.blue);
  const half = Math.max(200, width(name, nameSize, F.script) / 2 + 16);
  page.drawLine({ start: { x: W / 2 - half, y: H - 282 }, end: { x: W / 2 + half, y: H - 282 }, thickness: 0.8, color: C.gold });

  center("has successfully completed the course", H - 306, 13.5, F.sans, C.ink);
  center(c.courseTitle, H - 338, fit(c.courseTitle, 28, F.serif, 600), F.serif, C.navy);

  // ---- Details row: "Label: value" pairs ------------------------------------------
  const issued = c.issuedAt.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const pairs = [...details, { label: "Issued on", value: issued }];
  const gap = 26;
  let size = 11;
  // clean() trims, so the space after each label is measured separately.
  const labelW = (p: CertificateDetail, s: number) => width(`${p.label}:`, s, F.sans) + s * 0.3;
  const rowWidth = (s: number) =>
    pairs.reduce((sum, p) => sum + labelW(p, s) + width(p.value, s, F.sansBold), 0) + gap * (pairs.length - 1);
  while (rowWidth(size) > 640 && size > 8) size -= 0.5;
  let x = W / 2 - rowWidth(size) / 2;
  for (const p of pairs) {
    text(`${p.label}:`, x, H - 366, size, F.sans, C.muted);
    x += labelW(p, size);
    text(p.value, x, H - 366, size, F.sansBold, C.navy);
    x += width(p.value, size, F.sansBold) + gap;
  }

  // ---- Company registration -----------------------------------------------------
  const reg1 = COMPANY.cin
    ? `${COMPANY.legalName}  ·  Registered under the Companies Act, 2013, Ministry of Corporate Affairs, Government of India`
    : COMPANY.legalName;
  center(reg1, H - 388, 7.6, COMPANY.cin ? F.sans : F.sansBold, C.muted);
  const reg2 = [COMPANY.cin && `CIN: ${COMPANY.cin}`, COMPANY.udyam && `Registered MSME (Udyam), Ministry of MSME, Govt. of India  ·  Udyam Reg. No.: ${COMPANY.udyam}`]
    .filter(Boolean)
    .join("     ·     ");
  if (reg2) center(reg2, H - 400, 7.6, F.sans, C.muted);

  // ---- Seal and signatures ---------------------------------------------------------
  const lineY = 122;
  const cols = [
    { cx: 172, w: 170 },
    { cx: 490, w: 160 },
    { cx: 668, w: 160 },
  ];
  drawSeal(page, F, 332, 134, c.issuedAt.getFullYear());

  for (const [i, s] of SIGNATORIES.slice(0, cols.length).entries()) {
    const { cx, w } = cols[i];
    const bytes = await tryRead(path.join(ASSETS, "signatures", s.signature));
    if (bytes) {
      const img: PDFImage = await pdf.embedPng(bytes);
      const h = Math.min(46, (img.height / img.width) * (w - 20));
      const iw = (img.width / img.height) * h;
      page.drawImage(img, { x: cx - iw / 2, y: lineY + 3, width: iw, height: h });
    }
    page.drawLine({ start: { x: cx - w / 2, y: lineY }, end: { x: cx + w / 2, y: lineY }, thickness: 0.7, color: C.ink });
    center(s.name, lineY - 15, 11, F.sansBold, C.navy, cx);
    spaced(s.title.toUpperCase(), lineY - 29, 7.8, F.sansBold, C.goldDark, 0.9, cx);
  }

  // ---- Footer ------------------------------------------------------------------
  text(`Certificate ID: ${c.code}`, 110, 44, 8.5, F.sansBold, C.muted);
  const verify = `Verify at ${siteUrl().replace(/^https?:\/\//, "")}/verify`;
  text(verify, W - 110 - width(verify, 8.5, F.sansBold), 44, 8.5, F.sansBold, C.muted);

  const bytes = await pdf.save();
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

type Fonts = { display: PDFFont; serif: PDFFont; italic: PDFFont; script: PDFFont; sans: PDFFont; sansBold: PDFFont };

/** Logo mark, a thin gold divider, then the stacked "THE / Coding / Science" wordmark. */
function drawBrandLockup(page: PDFPage, F: Fonts, mark: PDFImage | null, cx: number, y: number) {
  const h = 56;
  const mw = mark ? (mark.width / mark.height) * h : 0;
  const textW = F.sansBold.widthOfTextAtSize("Science", 17);
  const total = mw + 22 + textW;
  let x = cx - total / 2;
  if (mark) page.drawImage(mark, { x, y, width: mw, height: h });
  x += mw + 10;
  page.drawLine({ start: { x, y: y + 4 }, end: { x, y: y + h - 4 }, thickness: 0.8, color: C.gold });
  x += 12;
  page.drawText("THE", { x, y: y + 42, size: 5.5, font: F.sansBold, color: C.navy });
  page.drawText("Coding", { x, y: y + 24, size: 17, font: F.sansBold, color: C.navy });
  page.drawText("Science", { x, y: y + 6, size: 17, font: F.sansBold, color: C.red });
}

/** Blue outer bracket and gold inner bracket in each corner, with red end dots. */
function drawCorners(page: PDFPage, W: number, H: number) {
  const corners = [
    { x: 20, y: H - 20, sx: 1, sy: -1 },
    { x: W - 20, y: H - 20, sx: -1, sy: -1 },
    { x: 20, y: 20, sx: 1, sy: 1 },
    { x: W - 20, y: 20, sx: -1, sy: 1 },
  ];
  for (const { x, y, sx, sy } of corners) {
    const p = (dx: number, dy: number) => ({ x: x + dx * sx, y: y + dy * sy });
    // Outer blue L.
    page.drawLine({ start: p(0, 62), end: p(0, 0), thickness: 1.4, color: C.edge });
    page.drawLine({ start: p(0, 0), end: p(62, 0), thickness: 1.4, color: C.edge });
    page.drawCircle({ ...p(62, 0), size: 2.2, color: C.red });
    page.drawCircle({ ...p(0, 62), size: 2.2, color: C.red });
    // Inner gold L with a softened corner.
    page.drawLine({ start: p(22, 54), end: p(22, 28), thickness: 1, color: C.gold });
    page.drawLine({ start: p(22, 28), end: p(28, 22), thickness: 1, color: C.gold });
    page.drawLine({ start: p(28, 22), end: p(54, 22), thickness: 1, color: C.gold });
    page.drawCircle({ ...p(54, 22), size: 1.6, color: C.gold });
    page.drawCircle({ ...p(22, 54), size: 1.6, color: C.gold });
  }
}

/** Rosette seal: scalloped blue edge, navy disc, gold rings, arc text, ribbons. */
function drawSeal(page: PDFPage, F: Fonts, cx: number, cy: number, year: number) {
  // drawSvgPath flips y, so PDF point (px, py) becomes SVG point (px, -py) with origin (0, 0).
  const poly = (pts: [number, number][], color: RGB) =>
    page.drawSvgPath(`M ${pts.map(([px, py]) => `${px.toFixed(2)},${(-py).toFixed(2)}`).join(" L ")} Z`, { x: 0, y: 0, color });

  // Ribbons behind the seal.
  for (const side of [-1, 1]) {
    const bx = cx + side * 14;
    poly(
      [
        [bx - 11, cy - 18],
        [bx + 11, cy - 18],
        [bx + 11 + side * 9, cy - 68],
        [bx + side * 9, cy - 60],
        [bx - 11 + side * 9, cy - 68],
      ],
      side < 0 ? C.gold : C.goldDark,
    );
  }

  // Scalloped edge: a 28-point star.
  const pts: [number, number][] = [];
  const n = 28;
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? 47 : 43;
    const a = (Math.PI * i) / n;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  poly(pts, C.edge);
  page.drawCircle({ x: cx, y: cy, size: 41, color: C.navy });
  page.drawCircle({ x: cx, y: cy, size: 39, borderColor: C.gold, borderWidth: 1 });
  page.drawCircle({ x: cx, y: cy, size: 26, borderColor: C.gold, borderWidth: 0.8 });

  arcText(page, F.sansBold, "THE CODING SCIENCE", cx, cy, 30, 6, "top");
  arcText(page, F.sansBold, "CERTIFIED  ·  EXCELLENCE", cx, cy, 30.5, 5.2, "bottom");

  const code = "</>";
  page.drawText(code, { x: cx - F.sansBold.widthOfTextAtSize(code, 13) / 2, y: cy + 1, size: 13, font: F.sansBold, color: C.white });
  page.drawLine({ start: { x: cx - 12, y: cy - 3 }, end: { x: cx + 12, y: cy - 3 }, thickness: 0.6, color: C.gold });
  const y = String(year);
  page.drawText(y, { x: cx - F.sansBold.widthOfTextAtSize(y, 7.5) / 2, y: cy - 13, size: 7.5, font: F.sansBold, color: C.white });
}

/** Text along a circle. "top" reads clockwise above the centre, "bottom" reads left to right below it. */
function arcText(page: PDFPage, font: PDFFont, s: string, cx: number, cy: number, r: number, size: number, where: "top" | "bottom") {
  const chars = [...s];
  const widths = chars.map((ch) => font.widthOfTextAtSize(ch, size) + 0.6);
  const span = widths.reduce((a, b) => a + b, 0) / r; // radians
  if (where === "top") {
    let a = Math.PI / 2 + span / 2;
    for (const [i, ch] of chars.entries()) {
      const mid = a - widths[i] / 2 / r;
      // Start the glyph half its width before the midpoint, along the clockwise tangent.
      const x = cx + r * Math.cos(mid) - (widths[i] / 2) * Math.sin(mid);
      const y = cy + r * Math.sin(mid) + (widths[i] / 2) * Math.cos(mid);
      page.drawText(ch, { x, y, size, font, color: C.white, rotate: degrees((mid * 180) / Math.PI - 90) });
      a -= widths[i] / r;
    }
  } else {
    let a = (3 * Math.PI) / 2 - span / 2;
    for (const [i, ch] of chars.entries()) {
      const mid = a + widths[i] / 2 / r;
      const x = cx + r * Math.cos(mid) + (widths[i] / 2) * Math.sin(mid);
      const y = cy + r * Math.sin(mid) - (widths[i] / 2) * Math.cos(mid);
      page.drawText(ch, { x, y, size, font, color: C.white, rotate: degrees((mid * 180) / Math.PI + 90) });
      a += widths[i] / r;
    }
  }
}
