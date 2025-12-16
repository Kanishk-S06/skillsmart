"use client"

import { useParams } from "next/navigation"
import { useAnalysis } from "@/hooks/useAnalysis"
import { ATSScore } from "@/components/ats-score"
import { SkillsList } from "@/components/skills-list"
import { GapsList } from "@/components/gaps-list"

export default function AnalysisPage() {
  const params = useParams()
  const resumeId = params?.resumeId as string

  if (!resumeId) {
    return <p>Invalid analysis link</p>
  }

  const { data, loading } = useAnalysis(resumeId)

  if (loading) return <p>Loading analysis...</p>
  if (!data) return <p>No analysis found</p>

  if (data.status !== "completed") {
    return <p>Analysis status: {data.status}</p>
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <ATSScore score={data.atsScore} />

      <div>
        <h2 className="font-semibold mb-2">Skills</h2>
        <SkillsList skills={data.skills.skills} />
      </div>

      <div>
        <h2 className="font-semibold mb-2">Gaps</h2>
        <GapsList gaps={data.gaps} />
      </div>
    </div>
  )
}
