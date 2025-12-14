"use client"

import { UploadButton } from "@uploadthing/react"
import type { OurFileRouter } from "@/app/api/uploadthing/core"
import { useRouter } from "next/navigation"

export default function UploadPage() {
  const router = useRouter()

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-xl border p-6 shadow">
        <h1 className="mb-4 text-xl font-semibold">
          Upload Your Resume (PDF)
        </h1>

        <UploadButton<OurFileRouter, "resumeUploader">
          endpoint="resumeUploader"
          onClientUploadComplete={(res) => {
            const resumeId = res?.[0]?.serverData?.resumeId

            if (resumeId) {
              router.push(`/analysis/${resumeId}`)
            }
          }}
          onUploadError={(error) => {
            alert(error.message)
          }}
        />
      </div>
    </div>
  )
}
