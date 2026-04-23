// components/charts/DoughnutChart.tsx

import { Doughnut } from "react-chartjs-2"

export function DoughnutChart() {
  const data = {
    labels: ["Shirts", "Shoes", "Bags"],
    datasets: [
      {
        data: [35, 35, 30],
        backgroundColor: [
          "#3b82f6", 
          "#14b8a6", 
          "#8b5cf6", 
        ],
        borderWidth: 0,
      },
    ],
  }

  const options = {
    cutout: "70%",
    plugins: {
      legend: {
        display: false, 
      },
    },
  }

  return (
    <div className="flex flex-col items-center gap-4">
      
      <div className="h-[220px] w-[220px] md:h-[260px] md:w-[260px]">
        <Doughnut data={data} options={options} />
      </div>

      
      <div className="flex flex-wrap justify-center gap-3">
        <button className="flex items-center gap-2 rounded-md bg-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500"></span>
          <span className="text-zinc-800 dark:text-zinc-200">Shirts</span>
        </button>

        <button className="flex items-center gap-2 rounded-md bg-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700">
          <span className="h-2.5 w-2.5 rounded-full bg-teal-500"></span>
          <span className="text-zinc-800 dark:text-zinc-200">Shoes</span>
        </button>

        <button className="flex items-center gap-2 rounded-md bg-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-500"></span>
          <span className="text-zinc-800 dark:text-zinc-200">Bags</span>
        </button>
      </div>
    </div>
  )
}
