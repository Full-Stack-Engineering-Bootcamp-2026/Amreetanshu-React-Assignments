"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { GrGithub, GrTwitter } from "react-icons/gr"

import { loginUser } from "@/api/auth.api"


import { useAppDispatch } from "@/store/hooks"
import { loginSuccess } from "@/store/slices/auth.slice"

export default function LoginPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch() 

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    try {
      const res = await loginUser({
        email,
        password,
      })

      console.log("LOGIN RESPONSE:", res)

      
      dispatch(
        loginSuccess({
          user: res.user,
          token: res.token,
        })
      )

      
      navigate("/")
    } catch (error: any) {
      console.error(error?.response?.data?.message)
      alert(error?.response?.data?.message || "Login failed")
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Left Image */}
      <div className="hidden w-1/2 md:flex">
        <img
          src="https://images.pexels.com/photos/7652387/pexels-photo-7652387.jpeg"
          alt="login"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Form */}
      <div className="flex w-full items-center justify-center overflow-y-auto p-6 md:w-1/2">
        <div className="w-full max-w-md space-y-6">
          <h1 className="text-2xl font-semibold">Login</h1>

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
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:opacity-90"
          >
            Log in
          </Button>

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="flex w-full items-center gap-2"
            >
              <GrGithub className="h-4 w-4" />
              Github
            </Button>

            <Button
              variant="outline"
              className="flex w-full items-center gap-2"
            >
              <GrTwitter className="h-4 w-4" />
              Twitter
            </Button>
          </div>

          <div className="space-y-2 text-sm">
            <p
              onClick={() => navigate("/create")}
              className="cursor-pointer text-purple-500 hover:underline"
            >
              Create account
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
