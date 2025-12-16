import "dotenv/config";
import { Worker } from "bullmq";
import axios from "axios";
import { redis } from "./lib/redis";
import { db } from "./lib/db";
import { extractTextFromPDF } from "./lib/pdf";
import { extractSkills } from "./lib/skill-extractor";
import { calculateATS } from "./lib/ats";

console.log("🚀 Resume analysis worker started");

new Worker(
  "resume-analysis",
  async (job) => {
    const { analysisId, resumeId } = job.data as {
      analysisId: string;
      resumeId: string;
    };

    try {
      console.log(`📝 Processing analysis ${analysisId}`);

      // 1️⃣ Mark as processing
      await db.analysis.update({
        where: { id: analysisId },
        data: { status: "processing" },
      });

      // 2️⃣ Fetch resume record
      console.log("📄 Fetching resume record...");
      const resume = await db.resume.findUnique({
        where: { id: resumeId },
      });

      if (!resume) {
        throw new Error("Resume not found");
      }

      // 3️⃣ Download PDF
      console.log("⬇️ Starting PDF download...");
      const response = await axios.get(resume.url, {
        responseType: "arraybuffer",
        timeout: 15_000,
        maxContentLength: 10 * 1024 * 1024,
        headers: {
          "User-Agent": "SkillSmart-Worker/1.0",
        },
        validateStatus: (status) => status === 200,
      });

      console.log("📦 PDF downloaded, bytes =", response.data.byteLength);

      const buffer = Buffer.from(response.data);

      // 4️⃣ Extract text
      console.log("🧠 Extracting text from PDF...");
      const rawText = await extractTextFromPDF(buffer);

      console.log("🧪 RAW TEXT LENGTH =", rawText.length);

      // ✅ 5️⃣ Extract skills
      console.log("🛠 Extracting skills...");
      const skills = extractSkills(rawText);

      console.log("🧾 Skills found:", skills);
      // 🎯 ATS calculation
      console.log("📊 Calculating ATS score...");
      const ats = calculateATS({
        rawText,
        skills: skills.skills,
      });

      console.log("📈 ATS Result:", ats);

      // 6️⃣ Save results
      await db.analysis.update({
        where: { id: analysisId },
        data: {
          rawText,
          skillsJson: skills,
          atsScore: ats.atsScore,
          gapsJson: ats.gaps,
          status: "completed",
        },
      });

      console.log(`✅ Analysis ${analysisId} completed`);
    } catch (error) {
      console.error("❌ Resume analysis failed:", error);

      await db.analysis.update({
        where: { id: analysisId },
        data: { status: "failed" },
      });
    }
  },
  {
    connection: redis,
    concurrency: 2,
  }
);
