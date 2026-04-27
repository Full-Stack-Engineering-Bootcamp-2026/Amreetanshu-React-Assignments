import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"


import {
  Users,
  DollarSign,
  ShoppingCart,
  MessageCircle,
  Star,
  
} from "lucide-react"

import CountUp from "react-countup"


export default function CardsPage() {
  return (
    <div className="p-6 space-y-8 bg-background text-foreground">

      <h1 className="text-2xl font-bold">Cards</h1>

      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 p-4 text-white">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          <span>Star this project on GitHub</span>
        </div>
        <span className="text-sm">View more</span>
      </div>

      
      <div>
        <h2 className="mb-3 text-lg text-muted-foreground">Big section cards</h2>
        <Card className="border-none bg-card">
          <CardContent className="p-6 text-muted-foreground">
            Large, full width sections goes here
          </CardContent>
        </Card>
      </div>

      
      <div>
        <h2 className="mb-3 text-lg text-muted-foreground">Responsive cards</h2>

        <div className="flex flex-wrap gap-6">
          
          
          <Card className="flex-1 min-w-[250px] border-none bg-card">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-orange-500 p-3 text-white">
                <Users />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total clients</p>
                <h2 className="text-xl font-bold">
                  <CountUp end={6389} duration={2} />
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-[250px] border-none bg-card">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-green-500 p-3 text-white">
                <DollarSign />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account balance</p>
                <h2 className="text-xl font-bold">
                  <CountUp end={46760.89} duration={2} prefix="$ " decimals={2} />
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-[250px] border-none bg-card">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-blue-500 p-3 text-white">
                <ShoppingCart />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">New sales</p>
                <h2 className="text-xl font-bold">
                  <CountUp end={376} duration={2} />
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-[250px] border-none bg-card">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-teal-500 p-3 text-white">
                <MessageCircle />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending contacts</p>
                <h2 className="text-xl font-bold">
                  <CountUp end={35} duration={2} />
                </h2>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>

      
      <div>
        <h2 className="mb-3 text-lg text-muted-foreground">Cards with title</h2>

        <div className="flex flex-wrap gap-6">

          <Card className="flex-1 min-w-[300px] border-none bg-card">
            <CardHeader>
              <CardTitle>Revenue</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-[300px] border-none bg-gradient-to-r from-purple-600 to-purple-500 text-white">
            <CardHeader>
              <CardTitle>Colored card</CardTitle>
            </CardHeader>
            <CardContent>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </CardContent>
          </Card>

        </div>
      </div>

    </div>
  )
}