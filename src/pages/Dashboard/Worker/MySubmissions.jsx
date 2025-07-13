import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { LoaderCircle } from "lucide-react";
import clsx from "clsx";

const MySubmissions = () => {
  const { user } = useContext(AuthContext);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/tasks/submissions/${user.email}`);
        const data = await res.json();
        setSubmissions(data.flatMap((task) => task.submissions || []));
        setLoading(false);
      } catch (err) {
        setError("Failed to load submissions.");
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchSubmissions();
    }
  }, [user]);

  return (
    <div className="min-h-screen md:my-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-8">
          My Submissions
        </h2>
        {loading ? (
          <div className="flex justify-center items-center">
            <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
          </div>
        ) : error ? (
          <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">{error}</p>
        ) : submissions.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-center text-lg font-medium">
            No submissions found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300 dark:border-gray-600">
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    Task Title
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    Submission Date
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    Details
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    Pay
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    Buyer
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission, index) => (
                  <tr
                    key={index}
                    className={clsx(
                      "border-b border-gray-300 dark:border-gray-600 transition-all duration-200 hover:shadow-lg",
                      index % 2 === 0 ? "border-opacity-50" : "border-opacity-100"
                    )}
                  >
                    <td className="px-4 py-4 text-gray-700 dark:text-gray-300 max-w-xs truncate">
                      {submission.task_title}
                    </td>
                    <td className="px-4 py-4 text-gray-700 dark:text-gray-300">
                      {new Date(submission.submission_date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4 text-gray-700 dark:text-gray-300 max-w-xs truncate">
                      {submission.submission_details}
                    </td>
                    <td className="px-4 py-4 text-gray-700 dark:text-gray-300">
                      ${submission.payable_amount}
                    </td>
                    <td className="px-4 py-4 text-gray-700 dark:text-gray-300">
                      {submission.buyer_name}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={clsx(
                          "px-2 py-1 rounded-full text-sm font-medium",
                          submission.submission_status === "approved"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : submission.submission_status === "rejected"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        )}
                      >
                        {submission.submission_status}
                      </span>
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

export default MySubmissions;