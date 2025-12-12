import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import { useAppSelector } from "../../hooks";
// Import the datalabels plugin
import ChartDataLabels from 'chartjs-plugin-datalabels';

// Register the plugin
ChartJS.register(Tooltip, Legend, ArcElement, ChartDataLabels); 

const PieChart = () => {
  const { darkMode } = useAppSelector((state) => state.darkMode);

  const textColor = darkMode ? "#fff" : "#000";
  ChartJS.defaults.color = textColor;

  const darkThemeColors = [
    "rgba(75, 192, 192, 0.8)", 
    "rgba(255, 99, 132, 0.8)", 
    "rgba(255, 205, 86, 0.8)", 
    "rgba(54, 162, 235, 0.8)", 
    "rgba(153, 102, 255, 0.8)",
  ];

  const lightThemeColors = [
    "rgba(75, 192, 192, 1)",
    "rgba(255, 99, 132, 1)",
    "rgba(255, 205, 86, 1)",
    "rgba(54, 162, 235, 1)",
    "rgba(153, 102, 255, 1)",
  ];

  const colors = darkMode ? darkThemeColors : lightThemeColors;

  const data = {
    labels: ["Facebook", "Instagram", "Twitter", "YouTube", "LinkedIn"],
    datasets: [
      {
        label: "Time Spent (minutes)",
        data: [120, 60, 30, 90, 45],
        backgroundColor: colors,
        borderColor: darkMode ? "#fff" : "#000",
        borderWidth: 1,
        hoverOffset: 4,
      },
    ],
  };

  // --- 3. Configure the Datalabels Plugin in options ---
  const options = {
    // You can optionally disable the default tooltip if you only want the datalabels
    plugins: {
      tooltip: {
        enabled: true, // Keep tooltips enabled for accessibility/details on hover
      },
      datalabels: {
        color: '#fff', // White color for the text (assuming background is dark/colored segments)
        font: {
          weight: 'bold',
          size: 14,
        },
        // 'formatter' controls the text displayed. Here, we show both label and value.
        formatter: (value, context) => {
          // You can calculate and display the percentage if you want:
          const total = context.dataset.data.reduce((acc, curr) => acc + curr, 0);
          const percentage = ((value / total) * 100).toFixed(1) + '%';
          
          // Display Label, Value, and Percentage (using a newline character)
          return context.chart.data.labels[context.dataIndex] + '\n' + percentage; 
        },
        // 'anchor' and 'align' help position the label
        anchor: 'center', // Center the label inside the slice
        align: 'center',
        // 'offset' is useful if you want to push the label away from the center
        // offset: 10,
      },
    },
  };

  return <Pie data={data} options={options} />;
};

export default PieChart;