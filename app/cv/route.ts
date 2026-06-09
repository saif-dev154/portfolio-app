import { NextResponse } from "next/server";

// Points to /public/cv.pdf when it exists, otherwise falls back to LinkedIn.
// To enable the PDF: add your CV as public/cv.pdf and set CV_URL env var to "/cv.pdf".
export function GET() {
  const cvUrl = process.env.CV_URL;
  if (cvUrl) {
    return NextResponse.redirect(
      new URL(cvUrl, process.env.NEXTAUTH_URL || "http://localhost:3000")
    );
  }
  return NextResponse.redirect(
    "https://www.linkedin.com/in/muhammad-saif-ur-rehman-983775341"
  );
}
