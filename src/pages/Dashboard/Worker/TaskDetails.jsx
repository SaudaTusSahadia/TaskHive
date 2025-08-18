import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { CheckCircle, LoaderCircle } from "lucide-react";
import { useParams, useNavigate } from "react-router";
import clsx from "clsx";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";
import { ErrorToast, SuccessToast } from "../../../utils/ToastShow";
import { FaList } from "react-icons/fa";
import { FaClipboardList, FaUserTie, FaEnvelope, FaCalendarAlt, FaDollarSign, FaUsers, FaInfoCircle, FaFileAlt } from "react-icons/fa";

const TaskDetails = () => {
  const { user } = useContext(AuthContext);
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [submissionDetails, setSubmissionDetails] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const { tasksSubmission, getTaskDetails } = useApi();

  // Fetch task details
  useEffect(() => {
    const fetchTask = async () => {
      try {
        // const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${taskId}`);
        const data = await getTaskDetails(taskId, user.email);
        setTask(data);
      } catch (err) {
        setError("Failed to load task details.");
      } finally {
        setLoading(false);
      }
    };

    if (user.email) {
      fetchTask();
    }
  }, [taskId, user.email]);

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!submissionDetails.trim()) {
      setError("Submission details cannot be empty.");
      return;
    }

    setSubmitting(true);
    setError(null);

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

    try {
      const result = await tasksSubmission(submission, user.email);

      if (result.acknowledged) {
        SuccessToast("Task submitted successfully!");
        setSubmissionDetails("");
        navigate("/dashboard/mysubmissions");
      } else {
        setError("Failed to submit task.");
        ErrorToast("Submission failed.");
      }
    } catch (err) {
      // Axios catches both 4xx and 5xx here
      const message =
        err.response?.data?.message || "Server error. Please try again.";
      setError(message);
      ErrorToast(message);
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
      </div>
    );
  }

  // Error or not found state
  if (error || !task) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-red-500 dark:text-red-400 text-lg font-medium">
          {error || "Task not found."}
        </p>
      </div>
    );
  }

  return (
    <Container>
      <div className="min-h-screen md:py-12 px-4 flex items-center justify-center">
        <div className="w-full boxcss">
          <h2 className="headercss  gap-5  text-indigo-500">
            <FaList></FaList> Task Details
          </h2>

          <div className="space-y-6">
            {/* Task Info */}
            <div className="boxcss ">
              <div className=" p-5 space-y-3">
                {/* Task Title */}
                <div className="flex items-center gap-2 mb-2">
                  <FaClipboardList className="text-blue-600 dark:text-blue-400 text-lg" />
                  <h3 className="text-xl font-semibold ">
                    {task.task_title}
                  </h3>
                </div>

                {/* Buyer */}
                <div className="flex items-center gap-2 ">
                  <FaUserTie className="text-green-600 dark:text-green-400" />
                  <p>
                    <strong>Buyer:</strong> {task.buyer_name}
                  </p>
                </div>

                {/* Buyer Email */}
                <div className="flex items-center gap-2 ">
                  <FaEnvelope className="text-indigo-600 dark:text-indigo-400" />
                  <p>
                    <strong>Buyer Email:</strong> {task.buyer_email}
                  </p>
                </div>

                {/* Due Date */}
                <div className="flex items-center gap-2 ">
                  <FaCalendarAlt className="text-pink-600 dark:text-pink-400" />
                  <p>
                    <strong>Due Date:</strong>{" "}
                    {new Date(task.completion_date).toLocaleDateString()}
                  </p>
                </div>

                {/* Pay */}
                <div className="flex items-center gap-2 ">
                  <FaDollarSign className="text-yellow-600 dark:text-yellow-400" />
                  <p>
                    <strong>Pay/Worker:</strong> ${task.payable_amount}
                  </p>
                </div>

                {/* Workers */}
                <div className="flex items-center gap-2 ">
                  <FaUsers className="text-purple-600 dark:text-purple-400" />
                  <p>
                    <strong>Workers Needed:</strong> {task.required_workers}
                  </p>
                </div>

                {/* Details */}
                <div className="flex items-start gap-2 ">
                  <FaInfoCircle className="text-blue-500 dark:text-blue-300 mt-1" />
                  <p>
                    <strong>Details:</strong> {task.task_detail}
                  </p>
                </div>

                {/* Submission Info */}
                <div className="flex items-start gap-2 ">
                  <FaFileAlt className="text-orange-500  mt-1" />
                  <p>
                    <strong>Submission Info:</strong> {task.submission_info}
                  </p>
                </div>
              </div>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-lg font-semibold text-indigo-500">
                  Submission Details
                </label>
                <textarea
                  value={submissionDetails}
                  onChange={(e) => setSubmissionDetails(e.target.value)}
                  className="w-full boxcss"
                  rows="5"
                  placeholder="Enter your submission details..."
                />
              </div>

              {error && (
                <p className="text-red-500 dark:text-red-400 text-sm">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={clsx(
                  "w-full p-3 border-2 border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg hover:border-blue-600 dark:hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-200 flex items-center justify-center gap-2",
                  submitting && "opacity-50 cursor-not-allowed"
                )}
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
    </Container>
  );
};

export default TaskDetails;
