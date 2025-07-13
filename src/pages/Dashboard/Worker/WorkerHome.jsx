import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { FileText, Clock, DollarSign, LoaderCircle } from "lucide-react";
import clsx from "clsx";

const WorkerHome = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalSubmissions: 0, pendingSubmissions: 0, totalEarnings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/tasks/stats/worker/${user.email}`);
        const data = await res.json();
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load statistics.");
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchStats();
    }
  }, [user]);

  return (
    <div className="min-h-screen md:my-16 p-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3">
          <FileText className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          Worker Dashboard
        </h2>
        {loading ? (
          <div className="flex justify-center items-center">
            <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
          </div>
        ) : error ? (
          <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">{error}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg h-full">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <FileText className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  Total Submissions
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  {stats.totalSubmissions}
                </p>
              </div>
            </div>
            <div className="p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg h-full">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <Clock className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  Pending Submissions
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  {stats.pendingSubmissions}
                </p>
              </div>
            </div>
            <div className="p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg h-full">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <DollarSign className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  Total Earnings
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  ${stats.totalEarnings.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkerHome;