"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) {
      setError("Passwords do not match!")
      return
    }
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.find((u: any) => u.email === email)) {
      setError("Email is already registered!")
      return
    }
    const newUser = { email, password }
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    router.push("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="flex flex-1 items-center justify-center min-h-screen">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-center mb-4">Register</h2>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full border px-3 py-2 rounded"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              className="w-full border px-3 py-2 rounded"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Confirm Password</label>
            <input
              type="password"
              className="w-full border px-3 py-2 rounded"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700">Register</Button>
          <div className="text-center text-sm">
            Already have an account? <Link href="/login" className="text-amber-600 hover:underline">Login</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
