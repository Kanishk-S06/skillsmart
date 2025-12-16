import { useEffect, useState } from "react"

export function useAnalysis(resumeId: string) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let interval: NodeJS.Timeout

    async function fetchStatus() {
      const res = await fetch(`/api/analysis/${resumeId}`)
      const json = await res.json()

      setData(json)
      setLoading(false)

      if (json.status === "completed" || json.status === "failed") {
        clearInterval(interval)
      }
    }

    fetchStatus()
    interval = setInterval(fetchStatus, 2000)

    return () => clearInterval(interval)
  }, [resumeId])

  return { data, loading }
}
