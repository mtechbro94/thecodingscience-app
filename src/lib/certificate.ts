import "server-only";
import crypto from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

// Unambiguous alphabet (no 0/O, 1/I) for codes people may type in.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newCertificateCode(): string {
  const bytes = crypto.randomBytes(8);
  let s = "";
  for (const b of bytes) s += ALPHABET[b % ALPHABET.length];
  return `TCS-${s.slice(0, 4)}-${s.slice(4)}`;
}

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export async function renderCertificatePdf(c: {
  code: string;
  learnerName: string;
  courseTitle: string;
  issuedAt: Date;
}): Promise<ArrayBuffer> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Certificate – ${c.courseTitle}`);
  const page = pdf.addPage([842, 595]); // A4 landscape
  const { width, height } = page.getSize();
  const serif = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const indigo = rgb(0.27, 0.22, 0.75);
  const ink = rgb(0.12, 0.12, 0.18);
  const muted = rgb(0.42, 0.42, 0.5);

  page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(0.99, 0.98, 0.95) });
  page.drawRectangle({ x: 24, y: 24, width: width - 48, height: height - 48, borderColor: indigo, borderWidth: 4 });
  page.drawRectangle({ x: 36, y: 36, width: width - 72, height: height - 72, borderColor: rgb(0.96, 0.62, 0.04), borderWidth: 1.5 });

  // Standard PDF fonts only cover Latin-1. To print names in Urdu/Hindi
  // scripts, embed a Unicode TTF with @pdf-lib/fontkit (see docs/ROADMAP.md).
  const latin1 = (t: string) => t.replace(/[^\x20-\x7E -ÿ]/g, "").trim() || "Learner";

  const center = (raw: string, y: number, size: number, font = sans, color = ink) => {
    const text = latin1(raw);
    const w = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (width - w) / 2, y, size, font, color });
  };
  // Shrink long names/titles so they always fit.
  const fit = (raw: string, max: number, font = serif) => {
    const text = latin1(raw);
    let size = max;
    while (font.widthOfTextAtSize(text, size) > width - 160 && size > 14) size -= 1;
    return size;
  };

  // Logo mark above the title (bundled with this route via outputFileTracingIncludes).
  try {
    const logo = await pdf.embedPng(await readFile(path.join(process.cwd(), "public", "brand", "logo-mark.png")));
    const h = 44;
    const w = (logo.width / logo.height) * h;
    page.drawImage(logo, { x: (width - w) / 2, y: height - 92 + 4, width: w, height: h });
  } catch {
    // Logo missing: the certificate still renders without it.
  }
  center("THE CODING SCIENCE", height - 108, 15, sansBold, indigo);
  center("Certificate of Completion", height - 160, 40, serif);
  center("This certifies that", height - 215, 14, sans, muted);
  center(c.learnerName, height - 270, fit(c.learnerName, 44), serif, indigo);
  center("has successfully completed the course", height - 310, 14, sans, muted);
  center(c.courseTitle, height - 355, fit(c.courseTitle, 28), serif);

  const date = c.issuedAt.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  page.drawText(`Issued ${date}`, { x: 80, y: 90, size: 11, font: sans, color: muted });
  page.drawText(`Certificate ID: ${c.code}`, { x: 80, y: 72, size: 11, font: sansBold, color: ink });
  const verify = `Verify at ${siteUrl()}/certificates/${c.code}`;
  page.drawText(verify, { x: width - 80 - sans.widthOfTextAtSize(verify, 10), y: 72, size: 10, font: sans, color: muted });

  const bytes = await pdf.save();
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}
