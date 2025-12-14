import { createUploadthing, type FileRouter } from "uploadthing/next"
import { getServerSession } from "next-auth"
import { authConfig } from "@/lib/auth"
import { db } from "@/lib/db"
import { analysisQueue } from "@/lib/queue"

const f = createUploadthing()

export const ourFileRouter = {
  resumeUploader: f({
    pdf: { maxFileSize: "4MB" },
  })
    .middleware(async () => {
      const session = await getServerSession(authConfig)

      if (!session?.user?.email) {
        throw new Error("Unauthorized")
      }

      return { userEmail: session.user.email }
    })
    .onUploadComplete(async ({ metadata, file }) => {
  const user = await db.user.findUnique({
    where: { email: metadata.userEmail },
  })

  if (!user) throw new Error("User not found")

  const resume = await db.resume.create({
    data: {
      userId: user.id,
      url: file.url,
    },
  })

  const analysis = await db.analysis.create({
    data: {
      resumeId: resume.id,
      userId: user.id,
      status: "queued",
    },
  })

  // ✅ PUSH JOB TO QUEUE
  await analysisQueue.add("analyze-resume", {
    analysisId: analysis.id,
    resumeId: resume.id,
  })

  return {
    resumeId: resume.id,
    analysisId: analysis.id,
  }
})


} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
