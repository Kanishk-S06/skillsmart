import { Worker } from "bullmq"
import { redis } from "./lib/redis"
import { db } from "./lib/db"
import "dotenv/config"

console.log("REDIS URL FROM WORKER =", process.env.UPSTASH_REDIS_URL)

console.log("🚀 Resume analysis worker started")

const worker = new Worker(
  "resume-analysis",
  async (job) => {
    const { analysisId, resumeId } = job.data as {
      analysisId: string
      resumeId: string
    }

    console.log(`📝 Processing analysis ${analysisId}`)

    await db.analysis.update({
      where: { id: analysisId },
      data: { status: "processing" },
    })

    await new Promise((res) => setTimeout(res, 5000))

    await db.analysis.update({
      where: { id: analysisId },
      data: { status: "completed" },
    })

    console.log(`✅ Analysis ${analysisId} completed`)
  },
  {
    connection: redis,
    concurrency: 2,
  }
)
