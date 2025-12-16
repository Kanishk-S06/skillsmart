const IDEAL_SKILL_COUNT = 8
const IDEAL_WORD_COUNT = 500

export function calculateATS({
  rawText,
  skills,
}: {
  rawText: string
  skills: string[]
}) {
  let score = 0
  const gaps: string[] = []

  // 1️⃣ Skill coverage (50 points)
  const skillScore = Math.min(
    (skills.length / IDEAL_SKILL_COUNT) * 50,
    50
  )
  score += skillScore

  if (skills.length < IDEAL_SKILL_COUNT) {
    gaps.push("Add more relevant technical skills")
  }

  // 2️⃣ Resume length (30 points)
  const wordCount = rawText.split(/\s+/).length

  const lengthScore =
    wordCount >= IDEAL_WORD_COUNT
      ? 30
      : (wordCount / IDEAL_WORD_COUNT) * 30

  score += lengthScore

  if (wordCount < IDEAL_WORD_COUNT) {
    gaps.push("Resume is too short")
  }

  // 3️⃣ Keywords / structure (20 points)
  const keywords = ["experience", "projects", "skills"]
  const keywordHits = keywords.filter((k) =>
    rawText.toLowerCase().includes(k)
  ).length

  const keywordScore = (keywordHits / keywords.length) * 20
  score += keywordScore

  if (keywordHits < keywords.length) {
    gaps.push("Missing important resume sections")
  }

  return {
    atsScore: Math.round(score),
    gaps,
  }
}
