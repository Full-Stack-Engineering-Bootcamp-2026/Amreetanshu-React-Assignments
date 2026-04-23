import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function Modals() {
  return (
    <div className="space-y-8 p-6">
      <h1 className="text-2xl font-semibold">Modals</h1>

      <div className="mb-8 flex items-center justify-between rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 p-4">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          <span>Star this project on GitHub</span>
        </div>
        <span className="text-sm">View more </span>
      </div>

      <div className="flex">
        <Card className="w-full md:w-3/6">
          <CardContent className="p-6 text-base leading-relaxed text-muted-foreground md:p-8 md:text-lg">
            This is possibly the most accessible a modal can get, using
            JavaScript. When opened, it uses assets/js/focus-trap.js to create a
            focus trap, which means that if you use your keyboard to navigate
            around, focus won't leak to the elements behind, staying inside the
            modal in a loop, until you take any action. Also, on small screens
            it is placed at the bottom of the screen, to account for larger
            devices and make it easier to click the larger buttons.
          </CardContent>
        </Card>
      </div>

      <button className="rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2.5 text-base transition hover:opacity-90 cursor-pointer">
            Open Modal
          </button>
    </div>
  )
}
