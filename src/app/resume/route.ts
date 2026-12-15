import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  try {
    const pdf = await readFile(path.join(process.cwd(), "public", "resume.pdf"));
    console.info("Resume download", new Date().toISOString());
    return new Response(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Amos-Sunday-Resume.pdf"',
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return new Response("Resume is not available yet.", { status: 404 });
    }
    console.error("Resume download failed", error);
    return new Response("Resume could not be downloaded.", { status: 500 });
  }
}
