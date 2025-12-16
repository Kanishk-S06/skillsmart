import { SKILLS } from "./skills"

export function extractSkills(text: string) {
  const normalized = text.toLowerCase()

  const foundSkills = SKILLS.filter((skill) =>
    normalized.includes(skill)
  )

  return {
    total: foundSkills.length,
    skills: foundSkills,
  }
}
