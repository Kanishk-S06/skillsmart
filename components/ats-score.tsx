import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function ATSScore({ score }: { score: number }) {
  return (
    <Card>
      <CardHeader className="text-lg font-semibold">
        ATS Score
      </CardHeader>
      <CardContent className="text-4xl font-bold">
        {score}/100
      </CardContent>
    </Card>
  )
}
