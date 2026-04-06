import { useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";

function Insights() {
  const { theme } = useOutletContext();
  const isDark = theme === "dark";

  const transactions = useSelector((state) => state.transactions.transactions);

  const getHighestSpendingCategory = (transactions) => {
    const categoryMap = {};

    transactions.forEach((t) => {
      if (t.type === "Expense") {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      }
    });

    let maxCategory = null;
    let maxAmount = 0;

    for (let category in categoryMap) {
      if (categoryMap[category] > maxAmount) {
        maxAmount = categoryMap[category];
        maxCategory = category;
      }
    }

    return { maxCategory, maxAmount };
  };

  const getMonthlyComparison = (transactions) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let currentMonthExpense = 0;
    let previousMonthExpense = 0;

    transactions.forEach((t) => {
      if (t.type !== "Expense") return;

      const date = new Date(t.date);
      const month = date.getMonth();
      const year = date.getFullYear();

      if (month === currentMonth && year === currentYear) {
        currentMonthExpense += t.amount;
      }

      if (
        (month === currentMonth - 1 && year === currentYear) ||
        (currentMonth === 0 && month === 11 && year === currentYear - 1)
      ) {
        previousMonthExpense += t.amount;
      }
    });

    return {
      currentMonthExpense,
      previousMonthExpense,
      difference: currentMonthExpense - previousMonthExpense,
    };
  };

  const getTopIncomeSources = (transactions) => {
    const incomeMap = {};

    transactions.forEach((t) => {
      if (t.type === "Income") {
        incomeMap[t.category] = (incomeMap[t.category] || 0) + t.amount;
      }
    });

    const sorted = Object.entries(incomeMap)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);

    return {
      primary: sorted[0],
      secondary: sorted[1],
    };
  };

  const { maxCategory, maxAmount } = getHighestSpendingCategory(transactions);

  const { currentMonthExpense, previousMonthExpense, difference } =
    getMonthlyComparison(transactions);

  const { primary, secondary } = getTopIncomeSources(transactions);

  const hasExpenses = transactions.some((t) => t.type === "Expense");
  const hasIncome = transactions.some((t) => t.type === "Income");

  const hasInsights = hasExpenses || hasIncome;

  return (
    <div
      className={`space-y-6 min-h-screen p-4 sm:p-6 ${
        isDark ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <h1
        className={`text-xl sm:text-3xl font-bold ${
          isDark ? "text-white" : "text-gray-800"
        }`}
      >
        📊 Insights Dashboard
      </h1>
      {!hasInsights && (
        <div
          className={`flex flex-col items-center justify-center flex-1 p-6 ${
            isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
          }`}
        >
          <p className="text-lg mb-2">No insights available yet</p>
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Add some transactions to start seeing insights 
          </p>
        </div>
      )}

      {hasInsights && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Highest Spending */}
        <div
          className={`p-4 sm:p-5 rounded-xl shadow ${
            isDark ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h2
            className={`text-xs sm:text-sm mb-2 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Highest Spending
          </h2>
          <p className="text-lg sm:text-xl font-semibold text-red-500 truncate">
            {maxCategory || "N/A"}
          </p>
          <p className={`${isDark ? "text-gray-300" : "text-gray-600"}`}>
            ₹{maxAmount ?? 0}
          </p>
        </div>

        <div
          className={`p-4 sm:p-5 rounded-xl shadow ${
            isDark ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h2
            className={`text-xs sm:text-sm mb-2 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            This Month
          </h2>
          <p
            className={`text-xl sm:text-2xl font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            ₹{currentMonthExpense}
          </p>
          <p
            className={`text-xs sm:text-sm ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Last month: ₹{previousMonthExpense}
          </p>
        </div>

        {/* Comparison */}
        <div
          className={`p-4 sm:p-5 rounded-xl shadow ${
            isDark ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h2
            className={`text-xs sm:text-sm mb-2 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Monthly Change
          </h2>

          <p
            className={`text-lg sm:text-xl font-semibold wrap-break-word ${
              difference > 0 ? "text-red-500" : "text-green-500"
            }`}
          >
            ₹{Math.abs(difference)}
          </p>

          <p
            className={`text-xs sm:text-sm ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {difference > 0 ? "⚠️ Spending increased" : "✅ You saved more"}
          </p>
        </div>

        {/* Primary Income */}
        {primary && (
          <div
            className={`p-4 sm:p-5 rounded-xl shadow ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2
              className={`text-xs sm:text-sm mb-2 ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Main Income Source
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-red-500 truncate">
              {primary.category}
            </p>
            <p className={`${isDark ? "text-gray-300" : "text-gray-600"}`}>
              ₹{primary.amount}
            </p>
          </div>
        )}

        {/* Secondary Income */}
        {secondary && (
          <div
            className={`p-4 sm:p-5 rounded-xl shadow ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2
              className={`text-xs sm:text-sm mb-2 ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Side Income Opportunity
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-red-500 truncate">
              {secondary.category}
            </p>
            <p className={`${isDark ? "text-gray-300" : "text-gray-600"}`}>
              ₹{secondary.amount}
            </p>
          </div>
        )}
      </div>
      )}

      
    </div>
  );
}

export default Insights;
