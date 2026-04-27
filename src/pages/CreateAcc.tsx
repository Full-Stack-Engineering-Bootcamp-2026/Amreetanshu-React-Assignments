
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { FaGithub } from "react-icons/fa6"
import { FaTwitter } from "react-icons/fa"
import { Link } from "react-router-dom"

export default function Singup() {
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gray-100 dark:bg-[#13171e] px-4">

      
      <div className="flex w-full max-w-5xl rounded-lg overflow-hidden shadow-lg
        bg-white text-black border 
       dark:bg-[#13171e] dark:text-white ">

        
        <div className="hidden md:block w-1/2">
          <img
            src="https://images.unsplash.com/photo-1599249300675-c39f1dd2d6be?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="login"
            className="h-full w-full object-cover"
          />
        </div>

    
        <div className="w-full md:w-1/2 p-8">

          <h2 className="text-2xl font-semibold mb-6">Login</h2>

          
          <div className="mb-4">
            <Label>Email</Label>
            <Input
              placeholder="babyDriver@gmail.com"
              className="mt-2 
                bg-white text-black border-gray-300
               dark:bg-[#13171e] dark:border-gray-600 dark:text-white"
            />
          </div>

          
          <div className="mb-4">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="************"
              className="mt-2 
                bg-white text-black border-gray-300
               dark:bg-[#13171e] dark:border-gray-600 dark:text-white"
            />
          </div>
              <div className="mb-4">
            <Label> confirm Password</Label>
            <Input
              type="password"
              placeholder="************"
              className="mt-2 
                bg-white text-black border-gray-300
               dark:bg-[#13171e] dark:border-gray-600 dark:text-white"
            />
          </div>


        
         <Link to="/dashboard">
  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
    Sign-up 
  </Button>
</Link>

        
          <div className="my-6 border-t border-gray-300 dark:border-gray-600" />

          
          <div className="space-y-3">

            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2
                border-gray-300 text-black hover:bg-gray-100
                dark:border-gray-600 dark:text-white dark:bg-[#13171e]"
            >
              <FaGithub /> Github
            </Button>

            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2
                border-gray-300 text-black hover:bg-gray-100
                dark:border-gray-600 dark:text-white dark:bg-[#13171e]"
            >
              <FaTwitter /> Twitter
            </Button>

          </div>

        

        </div>
      </div>
    </div>
  )
}