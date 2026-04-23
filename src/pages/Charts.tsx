// charts page

import "@/lib/charts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DoughnutChart } from "@/components/DoughnutChart";
import { LineChart } from "@/components/LineChart";
import { Star } from "lucide-react";

export default function ChartsPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">

      <h1 className="text-2xl font-semibold">Charts</h1>

       <div className="bg-gradient-to-r from-purple-600 to-purple-500 p-4 rounded-lg flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5" />
          <span>Star this project on GitHub</span>
        </div>
        <span className="text-sm">View more </span>
      </div>

      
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
  );
}