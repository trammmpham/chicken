"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function AuthNav() {
  const [user, setUser] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const u = localStorage.getItem("currentUser")
      setUser(u ? JSON.parse(u) : null)
    }
    // Listen for login/logout from other tabs
    const handler = () => {
      const u = localStorage.getItem("currentUser")
      setUser(u ? JSON.parse(u) : null)
    }
    window.addEventListener("storage", handler)
    return () => window.removeEventListener("storage", handler)
  }, [])

  function handleLogout() {
    localStorage.removeItem("currentUser")
    setUser(null)
    setShowModal(false)
    window.location.reload()
  }

  if (!user) {
    return (
      <>
        <Link href="/login" className="ml-4 px-4 py-2 rounded-md text-sm font-medium text-amber-600 border border-amber-600 hover:bg-amber-50 transition-colors">
          Login
        </Link>
        <Link href="/register" className="ml-2 px-4 py-2 rounded-md text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors">
          Register
        </Link>
      </>
    )
  }

  // Fake user info for demo
  const fakeInfo = {
    name: "Nguyễn Văn A",
    phone: "0901 234 567",
    address: "123 Đường 1, Quận 1, TP.HCM"
  }

  return (
    <>
      <Button className="ml-4 px-4 py-2 rounded-md text-sm font-medium bg-amber-600 hover:bg-amber-700" onClick={() => setShowModal(true)}>
        My Profile
      </Button>
      {showModal && (
        <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black/40">
          <div className="bg-white rounded-lg shadow-lg p-8 min-w-[350px] max-w-[90vw] relative flex flex-col items-center">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-black text-2xl" onClick={() => setShowModal(false)}>&times;</button>
            <h2 className="text-2xl font-bold mb-4">User Information</h2>
            <div className="mb-2 w-full"><span className="font-medium">Email:</span> {user.email}</div>
            <div className="mb-2 w-full"><span className="font-medium">Full Name:</span> {fakeInfo.name}</div>
            <div className="mb-2 w-full"><span className="font-medium">Phone:</span> {fakeInfo.phone}</div>
            <div className="mb-2 w-full"><span className="font-medium">Address:</span> {fakeInfo.address}</div>
            <Button className="mt-6 w-full bg-red-500 hover:bg-red-600" onClick={handleLogout}>Logout</Button>
          </div>
        </div>
      )}
    </>
  )
}
