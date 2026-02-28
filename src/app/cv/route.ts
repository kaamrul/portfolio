import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import { site } from "@/lib/site";

export const runtime = "nodejs";

function safeName(s: string) {
  return s.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "");
}

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "cv.pdf");
  const file = await fs.readFile(filePath);

  const build =
    process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ||
    process.env.NEXT_PUBLIC_BUILD_ID ||
    "v1";

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  const filename = `${safeName(site.name)}-CV-${yyyy}.${mm}.${dd}-${build}.pdf`;

  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/pdf",
      // dynamic filename here:
      "Content-Disposition": `attachment; filename="${filename}"`,
      // cache-safe; you can loosen later if you want:
      "Cache-Control": "no-store",
    },
  });
}