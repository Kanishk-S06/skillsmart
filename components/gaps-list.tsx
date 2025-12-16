import { Alert, AlertDescription } from "@/components/ui/alert"

export function GapsList({ gaps }: { gaps: string[] }) {
  return (
    <div className="space-y-2">
      {gaps.map((gap, i) => (
        <Alert key={i} variant="destructive">
          <AlertDescription>{gap}</AlertDescription>
        </Alert>
      ))}
    </div>
  )
}
