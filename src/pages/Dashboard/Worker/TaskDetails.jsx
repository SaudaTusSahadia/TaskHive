import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { CheckCircle, LoaderCircle } from "lucide-react";
import { useParams, useNavigate } from "react-router";
import clsx from "clsx";

const TaskDetails = () => {
  const { user } = useContext(AuthContext);
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [submissionDetails, setSubmissionDetails] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${taskId}`);
        const data = await res.json();
        setTask(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load task details.");
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!submissionDetails.trim()) {
      setError("Submission details cannot be empty.");
      return;
    }

    setSubmitting(true);
    try {
      const submission = {
        task_id: task._id,
        task_title: task.task_title,
        payable_amount: task.payable_amount,
        worker_email: user.email,
        worker_name: user.name || user.email.split("@")[0],
        buyer_name: task.buyer_name,
        buyer_email: task.buyer_email,
        submission_details: submissionDetails,
        submission_date: new Date().toISOString(),
        submission_status: "pending",
      };

      const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissions: [...(task.submissions || []), submission],
        }),
      });
      const result = await res.json();

      if (result.modifiedCount > 0) {
        setTask((prev) => ({
          ...prev,
          submissions: [...(prev.submissions || []), submission],
        }));
        setSubmissionDetails("");
        setError(null);
        navigate("/task-list");
      } else {
        setError("Failed to submit.");
      }
    } catch (err) {
      setError("Error submitting details.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
        <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
        <p className="text-red-500 dark:text-red-400 text-lg font-medium">{error || "Task not found."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen md:py-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3">
          Task Details
        </h2>
        <div className="space-y-6">
          <div className="p-6 border-2 border-gray-300 dark:border-gray-600 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {task.task_title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Buyer:</strong> {task.buyer_name}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Due Date:</strong> {new Date(task.completion_date).toLocaleDateString()}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Pay/Worker:</strong> ${task.payable_amount}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Workers Needed:</strong> {task.required_workers}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Details:</strong> {task.task_detail}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Submission Info:</strong> {task.submission_info}
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Submission Details
              </label>
              <textarea
                value={submissionDetails}
                onChange={(e) => setSubmissionDetails(e.target.value)}
                className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200 mt-2"
                rows="5"
                placeholder="Enter your submission details..."
              />
            </div>
            {error && <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className={clsx(
                "w-full p-3 border-2 border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg hover:border-blue-600 dark:hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-200 flex items-center justify-center gap-2",
                submitting && "opacity-50 cursor-not-allowed"
              )}
              aria-label="Submit Submission"
            >
              {submitting ? (
                <>
                  <LoaderCircle className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Submit
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;