
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const { theme } = useOutletContext();
  const isDark = theme === "dark";

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const transactions = useSelector((state) => state.transactions.transactions);

  const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b"];

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // filter transactions
  const filteredTransactions = transactions.filter((t) => {
    if (!startDate && !endDate) return true;

    const date = new Date(t.date);

    if (startDate && date < new Date(startDate)) return false;
    if (endDate && date > new Date(endDate)) return false;

    return true;
  });

  const prepareChartData = (transactions) => {
    const sorted = [...transactions].sort(
      (a, b) => new Date(a.date) - new Date(b.date),
    );

    let income = 0;
    let expense = 0;

    return sorted.map((t) => {
      if (t.type === "Income") income += t.amount;
      else expense += t.amount;

      return {
        date: t.date,
        income,
        expense,
        balance: income - expense,
      };
    });
  };

  // category data
  const prepareCategoryData = (transactions) => {
    const map = {};

    transactions.forEach((t) => {
      if (t.type === "Expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });

    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key],
    }));
  };

  const chartData = prepareChartData(filteredTransactions);
  const categoryData = prepareCategoryData(filteredTransactions);

  const latest = chartData[chartData.length - 1] || {};

  return (
    <div
      className={`space-y-6 min-h-screen p-6 ${
        isDark ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      
      <h1
        className={`text-xl sm:text-3xl font-bold ${
          isDark ? "text-white" : "text-gray-800"
        }`}
      >
        📊 Dashboard
      </h1>

       {/* Date Filters */}
      <div
        className={`p-4 rounded-xl shadow grid grid-cols-1 sm:grid-cols-3 gap-3 ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            isDark ? "bg-gray-700 text-white border-gray-600" : "bg-white"
          }`}
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            isDark ? "bg-gray-700 text-white border-gray-600" : "bg-white"
          }`}
        />

        <button
          onClick={() => {
            setStartDate("");
            setEndDate("");
          }}
          className={`w-full px-4 py-2 rounded-md ${
            isDark
              ? "bg-gray-700 hover:bg-gray-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Reset
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[
          {
            label: "Balance",
            value: latest.balance || 0,
            color: "text-blue-500",
          },
          {
            label: "Income",
            value: latest.income || 0,
            color: "text-green-500",
          },
          {
            label: "Expenses",
            value: Math.abs(latest.expense || 0),
            color: "text-red-500",
          },
        ].map((card, i) => (
          <div
            key={i}
            className={`p-4 sm:p-5 rounded-xl shadow ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <p
              className={`text-xl sm:text-2xl font-bold ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {card.label}
            </p>
            <h2 className={`text-xl sm:text-2xl font-bold ${card.color}`}>
              ₹{card.value}
            </h2>
          </div>
        ))}
      </div>

      
      <div className="grid lg:grid-rows-2 gap-6">
        {/* Line Chart */}
        <div
          className={`p-3 sm:p-5 rounded-xl shadow ${
            isDark ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h2
            className={`text-lg font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            📈 Balance Trend
          </h2>

          {chartData.length === 0 ? (
            <p className="text-center text-gray-400">No data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
              >
                <XAxis
                  dataKey="date"
                  stroke={isDark ? "#9ca3af" : "#374151"}
                  tick={{ fontSize: 10 }}
                  interval="preserveStartEnd"
                />

                <YAxis
                  stroke={isDark ? "#9ca3af" : "#374151"}
                  width={40}
                  tickFormatter={(value) =>
                    value >= 1000 ? `₹${value / 1000}k` : `₹${value}`
                  }
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#111827" : "#ffffff",
                    color: isDark ? "#f9fafb" : "#111827",
                    border: "none",
                    borderRadius: "8px",
                  }}
                />

                <Legend
                  wrapperStyle={{
                    color: isDark ? "#e5e7eb" : "#374151",
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Pie Chart */}
        <div
          className={`p-3 sm:p-5 rounded-xl shadow ${
            isDark ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h2
            className={`text-lg font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            🧾 Spending Breakdown
          </h2>

          {categoryData.length === 0 ? (
            <p className="text-center text-gray-400">No expenses available</p>
          ) : (
            <div className="w-full">
              <ResponsiveContainer
                width="100%"
                height={screenWidth < 640 ? 200 : 300}
              >
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={screenWidth < 640 ? 60 : 100}
                    label={false} 
                    labelLine={false}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#111827" : "#ffffff",
                      color: isDark ? "#f9fafb" : "#111827",
                      border: "none",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend
                    layout="horizontal"
                    verticalAlign="bottom"
                    align="center"
                    wrapperStyle={{
                      fontSize: "12px",
                      color: isDark ? "#e5e7eb" : "#374151",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {(() => {
                  const total = categoryData.reduce((sum, item) => sum + item.value, 0);
                  return categoryData.map((item, index) => {
                    const percent = ((item.value / total) * 100).toFixed(1);

                  return (
                    <div
                      key={index}
                      className="flex justify-between items-center text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: COLORS[index % COLORS.length],
                          }}
                        ></div>
                        <span
                          className={isDark ? "text-gray-200" : "text-gray-700"}
                        >
                          {item.name}
                        </span>
                      </div>

                      <span className="font-medium">{percent}%</span>
                    </div>
                  );
                  });
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
