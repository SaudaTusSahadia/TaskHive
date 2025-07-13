import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { Eye, CheckCircle, XCircle, LoaderCircle } from "lucide-react";
import clsx from "clsx";

const TaskReview = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/tasks/buyer/${user.email}`);
        const data = await res.json();
        // Filter tasks with pending submissions
        const tasksWithPending = data.filter((task) =>
          task.submissions?.some((sub) => sub.submission_status === "pending")
        );
        setTasks(tasksWithPending);
        setLoading(false);
      } catch (err) {
        setError("Failed to load tasks for review.");
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchTasks();
    }
  }, [user]);

  const handleViewSubmission = (submission) => {
    setSelectedSubmission(submission);
  };

  const handleApprove = async (taskId, submissionIndex) => {
    setLoading(true);
    try {
      const task = tasks.find((t) => t._id === taskId);
      const submission = task.submissions[submissionIndex];
      const payableAmount = task.payable_amount;

      const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissions: task.submissions.map((sub, idx) =>
            idx === submissionIndex ? { ...sub, submission_status: "approved" } : sub
          ),
        }),
      });
      const result = await res.json();

      if (result.modifiedCount > 0) {
        // Update worker coins
        await fetch(`${import.meta.env.VITE_URL}/users/${submission.worker_name}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: payableAmount }),
        });

        setTasks((prev) =>
          prev.map((t) =>
            t._id === taskId
              ? {
                  ...t,
                  submissions: t.submissions.map((sub, idx) =>
                    idx === submissionIndex ? { ...sub, submission_status: "approved" } : sub
                  ),
                }
              : t
          )
        );
      }
    } catch (err) {
      console.error("Error approving submission:", err);
    } finally {
      setLoading(false);
      setSelectedSubmission(null);
    }
  };

  const handleReject = async (taskId, submissionIndex) => {
    setLoading(true);
    try {
      const task = tasks.find((t) => t._id === taskId);
      const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissions: task.submissions.map((sub, idx) =>
            idx === submissionIndex ? { ...sub, submission_status: "rejected" } : sub
          ),
          required_workers: task.required_workers + 1,
        }),
      });
      const result = await res.json();

      if (result.modifiedCount > 0) {
        setTasks((prev) =>
          prev.map((t) =>
            t._id === taskId
              ? {
                  ...t,
                  submissions: t.submissions.map((sub, idx) =>
                    idx === submissionIndex ? { ...sub, submission_status: "rejected" } : sub
                  ),
                  required_workers: t.required_workers + 1,
                }
              : t
          )
        );
      }
    } catch (err) {
      console.error("Error rejecting submission:", err);
    } finally {
      setLoading(false);
      setSelectedSubmission(null);
    }
  };

  return (
    <div className="min-h-screen px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-200 mb-8 flex items-center gap-3">
          <Eye className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
          Tasks to Review
        </h2>
        {loading ? (
          <div className="flex justify-center items-center">
            <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
          </div>
        ) : error ? (
          <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">{error}</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-center text-lg font-medium">
            No tasks to review.
          </p>
        ) : (
          <div className="overflow-x-auto">
            {tasks.map((task) =>
              task.submissions
                .filter((sub) => sub.submission_status === "pending")
                .map((submission, submissionIndex) => (
                  <table key={`${task._id}-${submissionIndex}`} className="w-full table-auto border-collapse mb-6">
                    <thead>
                      <tr className="border-b-2 border-gray-300 dark:border-gray-600">
                        <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                          Worker Name
                        </th>
                        <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                          Task Title
                        </th>
                        <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                          Pay/Worker
                        </th>
                        <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                          View
                        </th>
                        <th className="px-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 text-lg">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        className={clsx(
                          "border-b border-gray-300 dark:border-gray-600 transition-all duration-200 hover:shadow-lg"
                        )}
                      >
                        <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                          {submission.worker_name}
                        </td>
                        <td className="px-4 py-4 text-gray-800 dark:text-gray-200 max-w-xs truncate">
                          {task.task_title}
                        </td>
                        <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                          ${task.payable_amount}
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => handleViewSubmission(submission)}
                            className="p-2 border-2 border-indigo-500 dark:border-indigo-400 text-indigo-500 dark:text-indigo-400 rounded-lg hover:border-indigo-600 dark:hover:border-indigo-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-all duration-200"
                            aria-label="View Submission"
                          >
                            <Eye size={18} />
                          </button>
                        </td>
                        <td className="px-4 py-4 flex gap-2">
                          <button
                            onClick={() => handleApprove(task._id, submissionIndex)}
                            disabled={loading}
                            className={clsx(
                              "p-2 border-2 border-green-500 dark:border-green-400 text-green-500 dark:text-green-400 rounded-lg hover:border-green-600 dark:hover:border-green-300 hover:text-green-600 dark:hover:text-green-300 transition-all duration-200",
                              loading && "opacity-50 cursor-not-allowed"
                            )}
                            aria-label="Approve Submission"
                          >
                            {loading ? <LoaderCircle className="animate-spin" size={18} /> : <CheckCircle size={18} />}
                          </button>
                          <button
                            onClick={() => handleReject(task._id, submissionIndex)}
                            disabled={loading}
                            className={clsx(
                              "p-2 border-2 border-red-500 dark:border-red-400 text-red-500 dark:text-red-400 rounded-lg hover:border-red-600 dark:hover:border-red-300 hover:text-red-600 dark:hover:text-red-300 transition-all duration-200",
                              loading && "opacity-50 cursor-not-allowed"
                            )}
                            aria-label="Reject Submission"
                          >
                            {loading ? <LoaderCircle className="animate-spin" size={18} /> : <XCircle size={18} />}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                ))
            )}
          </div>
        )}
        {selectedSubmission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 dark:bg-opacity-70">
            <div className="max-w-lg w-full p-6 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                <Eye className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
                Submission Detail
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {selectedSubmission.submission_detail || "No details provided."}
              </p>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="w-full border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-all duration-200"
                aria-label="Close Modal"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskReview;