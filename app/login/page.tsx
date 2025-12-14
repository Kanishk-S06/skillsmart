"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)

    const res = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    })

    if (!res?.error) {
      router.push("/upload")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-20 max-w-sm space-y-4"
    >
      <h1 className="text-xl font-semibold">Login</h1>

      <Input name="email" placeholder="Email" type="email" required />
      <Input
        name="password"
        placeholder="Password"
        type="password"
        required
      />

      <Button className="w-full">Login</Button>
    </form>
  )
}
