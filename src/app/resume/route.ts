import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

// kulkarniaditya.com/resume -> opens the resume PDF inline in the browser's
// viewer; the user downloads it themselves from there if they want a copy.
export async function GET() {
  const filePath = path.join(process.cwd(), "public", "resume.pdf");
  const file = await readFile(filePath);

  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Aditya_Kulkarni_Resume.pdf"',
    },
  });
}
