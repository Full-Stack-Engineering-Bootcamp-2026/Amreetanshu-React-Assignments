import "@/lib/charts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DoughnutChart } from "@/components/DoughnutChart";
import { LineChart } from "@/components/LineChart";
import CountUp from "react-countup"
import {
  Users,
  DollarSign,
  ShoppingCart,
  MessageCircle,
  Star,
} from "lucide-react"
import DataTable from "@/components/DataTable";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>

      <div className="mb-8 flex items-center justify-between rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 p-4">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          <span>Star this project on GitHub</span>
        </div>
        <span className="text-sm">View more →</span>
      </div>
      <h2 className="mb-3 text-lg text-gray-300">Responsive cards</h2>

      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

  <Card className="border-none bg-card">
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

  <Card className="border-none bg-card">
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

  <Card className="border-none bg-card">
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

  <Card className="border-none bg-card">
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
      <h1 className="text-2xl font-semibold">Tables</h1>


<div className="border rounded-lg p-4 bg-background">
<DataTable />
</div>

      <h1 className="mb-6 text-2xl font-bold">Charts</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        
        <Card className="
          bg-white 
          dark:bg-[#151517] 
          border border-zinc-200 
          dark:border-zinc-800
        ">
          <CardHeader>
            <CardTitle>Doughnut</CardTitle>
          </CardHeader>

          <CardContent>
            <DoughnutChart />
          </CardContent>
        </Card>

        
        <Card className="
          bg-white 
          dark:bg-[#151517] 
          border border-zinc-200 
          dark:border-zinc-800
        ">
          <CardHeader>
            <CardTitle>Line</CardTitle>
          </CardHeader>

          <CardContent>
            <LineChart />
          </CardContent>
        </Card>

      </div>
    </div>
    
  )
}
