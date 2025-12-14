import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
  _: Request,
  { params }: { params: Promise<{ resumeId: string }> }
) {
  const { resumeId } = await params // ✅ REQUIRED

  const resume = await db.resume.findUnique({
    where: { id: resumeId },
    include: { analysis: true },
  })

  if (!resume || !resume.analysis) {
    return NextResponse.json(
      { status: "not_found" },
      { status: 404 }
    )
  }

  return NextResponse.json({
    status: resume.analysis.status,
  })
}
