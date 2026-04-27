// app/login/page.tsx (or wherever you want)

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GrGithub } from "react-icons/gr";
import { GrTwitter } from "react-icons/gr";


export default function LoginPage() {
  return (
    <div className="h-screen flex bg-background text-foreground overflow-hidden">

      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2">
        <img
          src="https://images.pexels.com/photos/7652387/pexels-photo-7652387.jpeg"
          alt="login"
          className="h-full w-full object-cover"
        />
      </div>

      {/* RIGHT FORM */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6 overflow-y-auto">

        <div className="w-full max-w-md space-y-6">
          
          <h1 className="text-2xl font-semibold">Login</h1>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Email</label>
            <Input placeholder="Jane Doe" />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Password</label>
            <Input type="password" placeholder="************" />
          </div>

          <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:opacity-90">
            Log in
          </Button>

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-3">
            <Button variant="outline" className="w-full flex items-center gap-2">
              <GrGithub className="h-4 w-4" />
              Github
            </Button>

            <Button variant="outline" className="w-full flex items-center gap-2">
              <GrTwitter className="h-4 w-4" />
              Twitter
            </Button>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-purple-500 cursor-pointer hover:underline">
              Forgot your password?
            </p>
            <p className="text-purple-500 cursor-pointer hover:underline">
              Create account
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}