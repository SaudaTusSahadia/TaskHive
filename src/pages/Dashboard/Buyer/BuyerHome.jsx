import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { List, Clock, DollarSign, LoaderCircle, RefreshCcw } from "lucide-react";
import clsx from "clsx";

const BuyerHome = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalTasks: 0, pendingTasks: 0, totalPaid: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, [user]);

  const fetchStats = async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_URL}/stats/buyer/${user.email}`);
      const data = await res.json();
      setStats(data);
    } catch (err) {
      setError("Failed to load statistics.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-lg bg-gradient-to-br from-blue-50 dark:from-gray-900 to-indigo-50 dark:to-gray-800 transform transition-all duration-300">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 flex items-center gap-3">
            <List className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            Buyer Dashboard
          </h2>
          <button
            onClick={fetchStats}
            disabled={loading}
            className={clsx(
              "p-2 rounded-full border-2 border-indigo-500 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 hover:border-indigo-600 dark:hover:border-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-all duration-200",
              loading && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Refresh Stats"
          >
            {loading ? (
              <RefreshCcw className="w-5 h-5 animate-spin" />
            ) : (
              <RefreshCcw className="w-5 h-5" />
            )}
          </button>
        </div>
        {error ? (
          <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">{error}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="min-h-[150px] p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="h-full p-6 bg-white dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <List className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  Total Tasks
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  {stats.totalTasks}
                </p>
              </div>
            </div>
            <div className="min-h-[150px] p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="h-full p-6 bg-white dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <Clock className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  Pending Tasks
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  {stats.pendingTasks}
                </p>
              </div>
            </div>
            <div className="min-h-[150px] p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="h-full p-6 bg-white dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <DollarSign className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  Total Paid
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  ${stats.totalPaid}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerHome;