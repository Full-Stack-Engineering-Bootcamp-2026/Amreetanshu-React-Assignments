import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card"

export default function CardSmall() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">

      <Card className="w-full max-w-md shadow-lg">

        <CardContent className="space-y-4 p-6">

          <img
            src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
            alt="card"
            className="w-full h-56 object-cover rounded-md"
          />

        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:opacity-90 text-white">
            Forgot Password
          </Button>
        </CardFooter>

      </Card>

    </div>
  )
}