import { db } from "@/lib/db";
import { renderCertificatePdf } from "@/lib/certificate";

/** Public: anyone with the code can download/verify the certificate. */
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const cert = await db.certificate.findUnique({ where: { code: code.toUpperCase() } });
  if (!cert) return new Response("Certificate not found", { status: 404 });

  const pdf = await renderCertificatePdf(cert);
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${cert.code}.pdf"`,
      "Cache-Control": "public, max-age=86400",
    },
  });
}
