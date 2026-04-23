// lib/chartConfig.ts

// Core Chart.js import (main engine)
import {
  Chart as ChartJS, // base Chart class we register things on

  // Doughnut / Pie related
  ArcElement, // required for doughnut/pie charts

  // Line chart related
  CategoryScale, // x-axis (labels like Jan, Feb)
  LinearScale,   // y-axis (numbers)
  PointElement,  // dots on line chart
  LineElement,   // the actual line

  // Common
  Tooltip, // hover tooltip
  Legend,  // legend (even if disabled, still needed internally)
} from "chart.js";

// Register everything ONCE globally
ChartJS.register(
  ArcElement,      // enables doughnut chart
  CategoryScale,   // enables x-axis
  LinearScale,     // enables y-axis
  PointElement,    // enables points
  LineElement,     // enables line drawing
  Tooltip,         // enables tooltip
  Legend           // enables legend system
);