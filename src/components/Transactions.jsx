import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTransaction,
  deleteTransaction,
  editTransaction,
} from "../store/transactionSlice";
import { useOutletContext } from "react-router-dom";

function Transactions() {
  const { theme } = useOutletContext();
  const isDark = theme === "dark";

  const role = useSelector((state) => state.role.role);
  const transactions = useSelector((state) => state.transactions.transactions);
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState(null);

  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  // const [search2, setSearch2] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleEdit = (id) => {
    const transaction = transactions.find((t) => t.id === id);
    setCurrentTransaction(transaction);
    setEditModal(true);
  };

  const processedTransactions = transactions
    .filter((t) => (filter === "All" ? true : t.type === filter))
    .filter((t) => t.category.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => {
      if (minAmount && t.amount < minAmount) return false;
      if (maxAmount && t.amount > maxAmount) return false;
      return true;
    })
    .filter((t) => {
      const date = new Date(t.date);
      if (startDate && date < new Date(startDate)) return false;
      if (endDate && date > new Date(endDate)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "amount-asc") return a.amount - b.amount;
      if (sort === "amount-desc") return b.amount - a.amount;
      if (sort === "date-asc") return new Date(a.date) - new Date(b.date);
      if (sort === "date-desc") return new Date(b.date) - new Date(a.date);
      return 0;
    });

  const exportCSV = () => {
    const headers = ["Date", "Amount", "Category", "Type"];

    const rows = processedTransactions.map((t) => [
      t.date,
      t.amount,
      t.category,
      t.type,
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "transactions.csv";
    link.click();
  };

  const exportJSON = () => {
    const json = JSON.stringify(processedTransactions, null, 2);

    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions.json";
    link.click();
  };

  return (
    <div
      className={`space-y-6 min-h-screen p-6 ${
        isDark ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <h1
        className={`text-xl sm:text-3xl font-bold ${isDark ? "text-white" : "text-gray-800"}`}
      >
        💸 Transactions
      </h1>

      {/* Filter and sorting options */}
      {/* <div
        className={`p-4 rounded-xl shadow flex flex-wrap gap-3 ${isDark ? "bg-gray-800" : "bg-white"}`}
      > */}
      <div
        className={`p-4 rounded-xl shadow grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <select
          onChange={(e) => setFilter(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${isDark ? "bg-gray-800" : "bg-white"}`}
        >
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <select
          onChange={(e) => setSort(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${isDark ? "bg-gray-800" : "bg-white"}`}
        >
          <option value="">Sort By</option>
          <option value="amount-asc">Amount ↑</option>
          <option value="amount-desc">Amount ↓</option>
          <option value="date-asc">Date ↑</option>
          <option value="date-desc">Date ↓</option>
        </select>

        <input
          type="text"
          placeholder="Category..."
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            isDark
              ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
              : "bg-white text-gray-800 placeholder-gray-500"
          }`}
        />

        <input
          type="number"
          placeholder="Min ₹"
          onChange={(e) => setMinAmount(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            isDark
              ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
              : "bg-white text-gray-800 placeholder-gray-500"
          }`}
        />

        <input
          type="number"
          placeholder="Max ₹"
          onChange={(e) => setMaxAmount(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            isDark
              ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
              : "bg-white text-gray-800 placeholder-gray-500"
          }`}
        />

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

        <div className="flex flex-col sm:flex-row gap-2 col-span-1 sm:col-span-2 md:col-span-3">
          <button className="w-full sm:w-auto bg-green-600 text-white px-4 py-2 rounded" onClick={exportCSV}>
            Export CSV
          </button>
          <button className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded" onClick={exportJSON}>
            Export JSON
          </button>
        </div>
      </div>

      {/* Table */}
      <div
        className={`rounded-xl shadow overflow-x-auto ${isDark ? "bg-gray-800" : "bg-white"}`}
      >
        <table className="w-full text-sm">
          <thead
            className={`${isDark ? "bg-gray-700 text-gray-300" : "bg-gray-50 text-gray-600"}`}
          >
            <tr>
              <th className="p-2 sm:p-3 text-xs sm:text-sm text-left">Date</th>
              <th className="p-2 sm:p-3 text-xs sm:text-sm text-left">
                Amount
              </th>
              <th className="p-2 sm:p-3 text-xs sm:text-sm text-left">
                Category
              </th>
              <th className="p-2 sm:p-3 text-xs sm:text-sm text-left">Type</th>
              {role === "admin" && <th className="p-3">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {processedTransactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-400">
                  No transactions found
                </td>
              </tr>
            ) : (
              processedTransactions.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="p-2 sm:p-3 text-xs sm:text-sm">{t.date}</td>
                  <td className="p-2 sm:p-3 text-xs sm:text-sm">₹{t.amount}</td>
                  <td className="p-2 sm:p-3 text-xs sm:text-sm">
                    {t.category}
                  </td>
                  <td className="p-2 sm:p-3 text-xs sm:text-sm">{t.type}</td>

                  {role === "admin" && (
                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(t.id)}
                        className="bg-yellow-400 px-2 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => dispatch(deleteTransaction(t.id))}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Button */}
      {role === "admin" && (
        <button
          onClick={() => setShowModal(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-blue-600 text-white px-4 py-2 sm:px-5 sm:py-3 rounded-full text-sm sm:text-base"
        >
          + Add
        </button>
      )}

      {/* ADD MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className={`p-4 sm:p-6 rounded-xl w-[90%] max-w-md ${isDark ? "bg-gray-800 text-white" : "bg-white"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 font-semibold">Add Transaction</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);

                dispatch(
                  addTransaction({
                    date: formData.get("date"),
                    amount: Number(formData.get("amount")),
                    category: formData.get("category"),
                    type: formData.get("type"),
                  }),
                );

                setShowModal(false);
              }}
            >
              <input
                name="date"
                type="date"
                required
                className="w-full mb-2 p-2 border rounded"
              />
              <input
                name="amount"
                type="number"
                placeholder="Amount"
                required
                className="w-full mb-2 p-2 border rounded"
              />
              <input
                name="category"
                placeholder="Category"
                required
                className="w-full mb-2 p-2 border rounded"
              />

              <select
                name="type"
                className={`w-full mb-4 p-2 border rounded ${isDark ? "bg-gray-800" : "bg-white"}`}
              >
                <option>Income</option>
                <option>Expense</option>
              </select>

              {/* <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
                Save
              </button> */}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2  bg-gray-700 text-white rounded-md"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editModal && currentTransaction && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center"
          onClick={() => setEditModal(false)}
        >
          <div
            className={`p-4 sm:p-6 rounded-xl w-[90%] max-w-md ${isDark ? "bg-gray-800 text-white" : "bg-white"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 font-semibold">Edit Transaction</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);

                dispatch(
                  editTransaction({
                    id: currentTransaction.id,
                    date: formData.get("date"),
                    amount: Number(formData.get("amount")),
                    category: formData.get("category"),
                    type: formData.get("type"),
                  }),
                );

                setEditModal(false);
              }}
            >
              <input
                name="date"
                defaultValue={currentTransaction.date}
                type="date"
                className="w-full mb-2 p-2 border rounded"
              />
              <input
                name="amount"
                defaultValue={currentTransaction.amount}
                type="number"
                className="w-full mb-2 p-2 border rounded"
              />
              <input
                name="category"
                defaultValue={currentTransaction.category}
                className="w-full mb-2 p-2 border rounded"
              />

              <select
                name="type"
                defaultValue={currentTransaction.type}
                className={`w-full mb-4 p-2 border rounded ${isDark ? "bg-gray-800" : "bg-white"}`}
              >
                <option>Income</option>
                <option>Expense</option>
              </select>

              {/* <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
                Update
              </button> */}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditModal(false)}
                  className="px-4 py-2   bg-gray-700 text-white rounded-md"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;
