// components/charts/LineChart.tsx

import { Line } from "react-chartjs-2"

export function LineChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Organic",
        data: [42, 48, 40, 54, 67, 73, 70],
        borderColor: "#14b8a6",
        backgroundColor: "#14b8a6",
        tension: 0.4, 
        pointRadius: 0, 
      },
      {
        label: "Paid",
        data: [24, 50, 64, 74, 52, 51, 65],
        borderColor: "#8b5cf6",
        backgroundColor: "#8b5cf6",
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false, 
      },
    },

    scales: {
      x: {
        grid: { display: false }, 
        ticks: { color: "#9ca3af" }, 
      },
      y: {
        grid: { color: "rgba(255,255,255,0.05)" }, 
        ticks: { color: "#9ca3af" },
      },
    },
  }

  return (
    <div className="flex w-full flex-col gap-4">
      
      <div className="h-[260px] w-full md:h-[320px]">
        <Line data={data} options={options} />
      </div>

      
      <div className="flex flex-wrap justify-center gap-3">
        <button className="flex items-center gap-2 rounded-md bg-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700">
          <span className="h-2.5 w-2.5 rounded-full bg-teal-500"></span>
          <span className="text-zinc-800 dark:text-zinc-200">Organic</span>
        </button>

        <button className="flex items-center gap-2 rounded-md bg-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-500"></span>
          <span className="text-zinc-800 dark:text-zinc-200">Paid</span>
        </button>
      </div>
    </div>
  )
}
