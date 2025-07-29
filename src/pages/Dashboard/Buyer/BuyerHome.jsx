import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import {
  List,
  Clock,
  DollarSign,
  Eye,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";

const BuyerHome = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    totalPaid: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  const {
    getPendingSubmission,
    getTheBuyerStatus,
    patchApproveTheSession,
    patchRejectTheSession,
  } = useApi();

  useEffect(() => {
    if (user?.email) {
      fetchStats();
      fetchPendingSubmissions();
    }
  }, [user?.email]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const data = await getTheBuyerStatus(user.email);
      setStats(data);
    } catch {
      setError("Failed to load statistics.");
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingSubmissions = async () => {
    try {
      const data = await getPendingSubmission(user.email);
      setSubmissions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromUI = (submissionToRemove) => {
    setSubmissions((prev) =>
      prev.filter(
        (sub) =>
          !(
            sub.task_id === submissionToRemove.task_id &&
            sub.worker_email === submissionToRemove.worker_email
          )
      )
    );
  };

  const handleApprove = async (submission) => {
    try {
      const result = await patchApproveTheSession({
        taskId: submission.task_id,
        worker_email: submission.worker_email,
        payment_email: user.email,
      });

      if (result.modified) {
        removeFromUI(submission);
        setSelectedSubmission(null);
      } else {
        console.error("Approval failed: No modification");
      }
    } catch (err) {
      console.error("Failed to approve submission:", err);
    }
  };

  const handleReject = async (submission) => {
    try {
      const result = await patchRejectTheSession({
        taskId: submission.task_id,
        worker_email: submission.worker_email,
        buyer_name: user.name,
        task_title: submission.task_title,
        email: user.email
      });

      if (result.modified) {
        removeFromUI(submission);
        setSelectedSubmission(null);
      } else {
        console.error("Rejection failed: No modification");
      }
    } catch (err) {
      console.error("Failed to reject submission:", err);
    }
  };

  return (
    <Container>
      <div className="space-y-12">
        {/* === STATISTICS === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { label: "Total Tasks", icon: <List />, value: stats.totalTasks },
            {
              label: "Pending Tasks",
              icon: <Clock />,
              value: stats.pendingTasks,
            },
            {
              label: "Total Paid",
              icon: <DollarSign />,
              value: `$${stats.totalPaid}`,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg"
            >
              <div className="h-full p-6 bg-white dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </h3>
                <p className="text-4xl font-bold text-gray-700 dark:text-gray-300 mt-4">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* === TASK TO REVIEW === */}
        <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            Tasks To Review
          </h2>
          {submissions.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">
              No pending submissions found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-2">Worker</th>
                    <th className="px-4 py-2">Task</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((s, idx) => (
                    <tr key={idx} className="border-t dark:border-gray-700">
                      <td className="px-4 py-2">{s.worker_name}</td>
                      <td className="px-4 py-2">{s.task_title}</td>
                      <td className="px-4 py-2">${s.payable_amount}</td>
                      <td className="px-4 py-2 space-x-2 flex gap-5">
                        <button
                          className="text-indigo-600 hover:underline"
                          onClick={() => setSelectedSubmission(s)}
                          title="View Submission"
                        >
                          <Eye size={24} />
                        </button>
                        <button
                          className="text-green-600 hover:underline"
                          onClick={() => handleApprove(s)}
                          title="Approve"
                        >
                          <CheckCircle size={24} />
                        </button>
                        <button
                          className="text-red-600 hover:underline"
                          onClick={() => handleReject(s)}
                          title="Reject"
                        >
                          <XCircle size={24} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* === MODAL === */}
        {selectedSubmission && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg w-full max-w-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                Submission Detail
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {selectedSubmission.submission_details}
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="px-4 py-2 border border-gray-500 rounded-lg text-gray-700 dark:text-gray-300"
                >
                  Close
                </button>
                <button
                  onClick={() => handleApprove(selectedSubmission)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleReject(selectedSubmission)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
};

export default BuyerHome;
