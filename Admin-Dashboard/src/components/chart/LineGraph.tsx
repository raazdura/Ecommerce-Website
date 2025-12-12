import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useAppSelector } from "../../hooks";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const LineGraph = () => {
  const { darkMode } = useAppSelector((state) => state.darkMode);

  // --- 1. Only set the default text color based on the theme ---
  const textColor = darkMode ? "#fff" : "#000";
  ChartJS.defaults.color = textColor;

  // Removed conflicting lines: ChartJS.defaults.backgroundColor and ChartJS.defaults.borderColor

  // --- 2. Define contrasting colors for the line and area ---
  // Use a vibrant color for the line itself
  const lineColor = "rgb(255, 99, 132)"; // A bright red/pink

  // Use a semi-transparent fill color for the area under the line
  const areaFillColor = darkMode
    ? "rgba(255, 99, 132, 0.3)" // Lighter fill for dark mode
    : "rgba(255, 99, 132, 0.5)"; // Darker fill for light mode

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: textColor, // Ensure legend text is readable
        },
      },
      title: {
        display: true,
        text: "Website Traffic",
        color: textColor, // Ensure title text is readable
      },
    },
    scales: {
      x: {
        // Ensure axis labels are visible and grid lines are subtly colored
        grid: {
          color: darkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
        },
        ticks: { color: textColor },
      },
      y: {
        // Ensure axis labels are visible and grid lines are subtly colored
        grid: {
          color: darkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
        },
        ticks: { color: textColor },
      },
    },
  };

  const data = {
    labels: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    datasets: [
      {
        label: "Traffic",
        data: [10000, 30000, 15000, 30000, 25000, 19000, 50000],

        // --- Apply the contrasting styles here ---
        borderColor: lineColor, // Color of the line
        backgroundColor: areaFillColor, // Color of the area under the line
        pointBackgroundColor: lineColor, // Color of the points/dots
        fill: true, // Crucial to show the areaFillColor
        tension: 0.4, // Optional: smooths the line curve
      },
    ],
  };

  return <Line data={data} options={options} />;
};

export default LineGraph;
