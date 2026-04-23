import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Files() {
  return (
    <div className="flex items-center justify-center min-h-screen">

      <Card className="relative w-full max-w-3xl pt-0">

        <img
          src="https://images.pexels.com/photos/5499122/pexels-photo-5499122.jpeg"
          alt="Event cover"
          className="relative z-20 aspect-video w-full object-cover"
        />

        <CardHeader>
          <CardAction>
            <Badge variant="secondary">Featured</Badge>
          </CardAction>

          <CardTitle>In Making</CardTitle>

          <CardDescription>
            The app is in making we will get to it soon
          </CardDescription>
        </CardHeader>

      </Card>

    </div>
  )
}