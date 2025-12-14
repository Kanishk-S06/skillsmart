"use client"

import { useEffect, useState } from "react"

type Props = {
  resumeId: string
  initialStatus: string
}

export function StatusPoller({ resumeId, initialStatus }: Props) {
  const [status, setStatus] = useState(initialStatus)

  useEffect(() => {
    if (status === "completed" || status === "failed") return

    const interval = setInterval(async () => {
      const res = await fetch(`/api/analysis/${resumeId}`)
      const data = await res.json()
      setStatus(data.status)
    }, 2000)

    return () => clearInterval(interval)
  }, [resumeId, status])

  return (
    <div className="mt-6 rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">Analysis Status</p>
      <p className="mt-2 text-lg font-semibold capitalize">
        {status}
      </p>

      {status === "processing" && (
        <p className="mt-2 text-sm text-blue-600">
          Processing your resume…
        </p>
      )}

      {status === "completed" && (
        <p className="mt-2 text-sm text-green-600">
          Analysis completed 🎉
        </p>
      )}

      {status === "failed" && (
        <p className="mt-2 text-sm text-red-600">
          Analysis failed ❌
        </p>
      )}
    </div>
  )
}
