"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const form = new FormData(e.currentTarget)

    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
        name: form.get("name"),
      }),
    })

    setLoading(false)

    if (res.ok) {
      router.push("/login")
    } else {
      alert("Registration failed")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-20 max-w-sm space-y-4"
    >
      <h1 className="text-xl font-semibold">Create Account</h1>

      <Input name="name" placeholder="Name" />
      <Input name="email" placeholder="Email" type="email" required />
      <Input
        name="password"
        placeholder="Password"
        type="password"
        required
      />

      <Button className="w-full" disabled={loading}>
        {loading ? "Creating..." : "Register"}
      </Button>
    </form>
  )
}
