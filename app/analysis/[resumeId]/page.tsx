import { db } from "@/lib/db"
import { StatusPoller } from "./StatusPoller"

export default async function AnalysisPage({
  params,
}: {
  params: Promise<{ resumeId: string }>
}) {
  const { resumeId } = await params // ✅ REQUIRED

  const resume = await db.resume.findUnique({
    where: { id: resumeId },
    include: { analysis: true },
  })

  if (!resume || !resume.analysis) {
    return <div>Analysis not found</div>
  }

  return (
    <div className="mx-auto max-w-2xl py-10">
      <h1 className="text-2xl font-bold">Resume Analysis</h1>

      <StatusPoller
        resumeId={resumeId}
        initialStatus={resume.analysis.status}
      />
    </div>
  )
}
