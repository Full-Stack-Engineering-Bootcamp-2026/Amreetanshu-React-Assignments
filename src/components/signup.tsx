"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { registerUser } from "@/api/auth.api"

export default function SignupPage() {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSignup = async () => {
    try {
      const res = await registerUser({
        name,
        email,
        password,
      })

      console.log(res)

      
      navigate("/login")
    } catch (error: any) {
      console.error(error?.response?.data?.message)
      alert(error?.response?.data?.message || "Signup failed")
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Left Image */}
      <div className="hidden w-1/2 md:flex">
        <img
          src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
          alt="signup"
          className="h-full w-full object-cover"
        />
      </div>

      
      <div className="flex w-full items-center justify-center overflow-y-auto p-6 md:w-1/2">
        <div className="w-full max-w-md space-y-6">
          <h1 className="text-2xl font-semibold">Create Account</h1>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Name</label>
            <Input
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Email</label>
            <Input
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Password</label>
            <Input
              type="password"
              placeholder="************"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            onClick={handleSignup}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:opacity-90"
          >
            Sign up
          </Button>

          <div className="space-y-2 text-sm">
            <p
              onClick={() => navigate("/login")}
              className="cursor-pointer text-purple-500 hover:underline"
            >
              Already have an account? Login
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
