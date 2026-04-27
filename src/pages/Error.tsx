// app/not-found.tsx (Next.js convention for 404)

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {Link} from "react-router-dom"

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background text-foreground overflow-hidden">

      <Card className="w-full max-w-md text-center shadow-md">
        <CardContent className="p-8 space-y-6">

          
          <h1 className="text-6xl font-bold">404</h1>

          
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Page not found</h2>
            <p className="text-sm text-muted-foreground">
              The page you are looking for doesn’t exist or has been moved.
            </p>
          </div>

          
          <Link to="/">
            <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:opacity-90">
              Go back home
            </Button>
          </Link>

        </CardContent>
      </Card>

    </div>
  )
}