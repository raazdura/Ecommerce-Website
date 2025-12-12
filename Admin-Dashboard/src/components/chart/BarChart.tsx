import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useAppSelector } from "../../hooks";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarChart = () => {
  const { darkMode } = useAppSelector((state) => state.darkMode);

  // Set the default text color (labels, title, legend, axes) based on the theme.
  // DO NOT set the default background or border color, as this applies to EVERYTHING.
  const textColor = darkMode ? "#fff" : "#000";
  ChartJS.defaults.color = textColor;

  // --- 1. Define contrasting colors for the bars ---
  
  // A consistent color for the bars that contrasts well on either a light or dark background
  const barColor = darkMode ? "rgba(100, 181, 246, 0.8)" : "rgba(33, 150, 243, 0.9)"; // Blue tone
  
  // Border color for the bars that contrasts with the app background
  const barBorderColor = darkMode ? "#fff" : "#333"; 

  // The rest of the unnecessary/conflicting ChartJS.defaults settings are removed.

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Weekly Order Volume',
        color: textColor, // Ensure the title uses the correct text color
      },
    },
    scales: {
        x: {
            // Ensure axis labels are visible
            grid: { color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' },
            ticks: { color: textColor }
        },
        y: {
            // Ensure axis labels are visible
            grid: { color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' },
            ticks: { color: textColor }
        },
    }
  };
  
  const data = {
    labels: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    datasets: [
      {
        label: "Order number",
        data: [120, 300, 150, 180, 100, 200, 300],
        // 2. Use the contrasting bar color
        backgroundColor: barColor, 
        borderColor: barBorderColor,
        borderWidth: 1,
      },
    ],
  };
  
  return <Bar options={options} data={data} />;
};

export default BarChart;