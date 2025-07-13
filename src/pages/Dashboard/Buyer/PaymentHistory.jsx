import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { Receipt, LoaderCircle } from "lucide-react";
import clsx from "clsx";

const PaymentHistory = () => {
  const { user } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/tasks/buyer/${user.email}`);
        const data = await res.json();
        // Filter for completed tasks and sort by completion_date descending
        const completedPayments = data
          .filter((task) => task.is_completed)
          .sort((a, b) => new Date(b.completion_date) - new Date(a.completion_date));
        setPayments(completedPayments);
        setLoading(false);
      } catch (err) {
        setError("Failed to load payment history.");
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchPayments();
    }
  }, [user]);

  return (
    <div className="min-h-screen px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-200 mb-8 flex items-center gap-3">
          <Receipt className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
          Payment History
        </h2>
        {loading ? (
          <div className="flex justify-center items-center">
            <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
          </div>
        ) : error ? (
          <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">{error}</p>
        ) : payments.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-center text-lg font-medium">
            No payment history found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300 dark:border-gray-600">
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                    Task Title
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                    Workers
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                    Pay/Worker
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                    Total Cost
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment, index) => (
                  <tr
                    key={payment._id}
                    className={clsx(
                      "border-b border-gray-300 dark:border-gray-600 transition-all duration-200 hover:shadow-lg",
                      index % 2 === 0 ? "border-opacity-50" : "border-opacity-100"
                    )}
                  >
                    <td className="px-4 py-4 text-gray-800 dark:text-gray-200 max-w-xs truncate">
                      {payment.task_title}
                    </td>
                    <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                      {payment.required_workers}
                    </td>
                    <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                      ${payment.payable_amount}
                    </td>
                    <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                      ${payment.total_cost}
                    </td>
                    <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                      {new Date(payment.completion_date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentHistory;