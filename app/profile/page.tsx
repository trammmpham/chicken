"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== "undefined") {
      const u = localStorage.getItem("currentUser")
      setUser(u ? JSON.parse(u) : null)
    }
  }, [])

  function handleLogout() {
    localStorage.removeItem("currentUser")
    router.push("/login")
  }

  // Fake info for demo
  const fakeInfo = {
    name: "John Smith",
    phone: "(555) 123-4567",
    address: "123 Main Street, District 1, Ho Chi Minh City"
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="bg-white p-8 rounded shadow-md w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">You are not logged in</h2>
          <Button onClick={() => router.push("/login")} className="bg-amber-600 hover:bg-amber-700 mt-4">Go to Login</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>
        <div className="mb-4"><span className="font-medium">Email:</span> {user.email}</div>
        <div className="mb-4"><span className="font-medium">Full Name:</span> {fakeInfo.name}</div>
        <div className="mb-4"><span className="font-medium">Phone:</span> {fakeInfo.phone}</div>
        <div className="mb-4"><span className="font-medium">Address:</span> {fakeInfo.address}</div>
        <Button onClick={handleLogout} className="w-full bg-red-500 hover:bg-red-600 mt-6">Logout</Button>
      </div>
    </div>
  )
}
