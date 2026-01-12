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
  Filler,
} from "chart.js";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { getIncomeWeakData } from "../../../api/user.api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const EarningsChart = () => {
  const dispatch = useDispatch();

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });

  useEffect(() => {
    const fetchIncomeWeekTotal = async () => {
      try {
        dispatch(setLoading(true));
        const response = await getIncomeWeakData();

        const rawData = response?.data || [];

        const labels = rawData.map((item) => item.date);
        const dataPoints = rawData.map((item) =>
          parseFloat(item.count.toFixed(2))
        );

        setChartData({
          labels,
          datasets: [
            {
              label: `Earnings (${getMoneySymbol()})`,
              data: dataPoints,

              /* 🔵 Line color */
              borderColor: "#6366f1", // indigo / purple-blue

              /* 🌈 Soft gradient fill */
              backgroundColor: (context) => {
                const ctx = context.chart.ctx;
                const gradient = ctx.createLinearGradient(0, 0, 0, 240);
                gradient.addColorStop(0, "rgba(99, 102, 241, 0.35)");
                gradient.addColorStop(1, "rgba(99, 102, 241, 0)");
                return gradient;
              },

              tension: 0.4,
              fill: true,

              /* 🔵 Points */
              pointBackgroundColor: "#6366f1",
              pointBorderColor: "#ffffff",
              pointBorderWidth: 2,
              pointHoverRadius: 7,
              pointRadius: 5,
            },
          ],
        });
      } catch (err) {
        console.error("Error fetching weekly income data:", err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchIncomeWeekTotal();
  }, [dispatch]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#111827",
        bodyColor: "#374151",
        borderColor: "#e5e7eb",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
        ticks: {
          color: "#6b7280",
        },
      },
      y: {
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
        ticks: {
          color: "#6b7280",
          callback: function (value) {
            return getMoneySymbol() + value;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 h-100 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Earnings Overview
      </h2>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default EarningsChart;
