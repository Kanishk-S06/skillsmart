import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
  _: Request,
  { params }: { params: Promise<{ resumeId: string }> }
) {
  const { resumeId } = await params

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

  const analysis = resume.analysis

  return NextResponse.json({
    status: analysis.status,
    atsScore: analysis.atsScore,
    skills: analysis.skillsJson,
    gaps: analysis.gapsJson,
  })
}
