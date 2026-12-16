import { db } from "@/lib/db";
import { renderCertificatePdf } from "@/lib/certificate";
import { getCourse } from "@/content";
import { getBand } from "@/content/bands";

/** Public: anyone with the code can download/verify the certificate. */
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const cert = await db.certificate.findUnique({ where: { code: code.toUpperCase() } });
  if (!cert) return new Response("Certificate not found", { status: 404 });

  const course = getCourse(cert.courseSlug);
  const band = course ? getBand(course.band) : null;
  const details = [
    ...(course ? [{ label: "Track", value: course.track }] : []),
    ...(band ? [{ label: "Level", value: `${band.name} (Grades ${band.grades[0]}–${band.grades[1]})` }] : []),
  ];

  const pdf = await renderCertificatePdf(cert, details);
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${cert.code}.pdf"`,
      "Cache-Control": "public, max-age=86400",
    },
  });
}
