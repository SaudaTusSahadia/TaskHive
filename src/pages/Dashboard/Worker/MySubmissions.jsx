import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { LoaderCircle } from "lucide-react";
import clsx from "clsx";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";

const MySubmissions = () => {
  const { user } = useContext(AuthContext);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5); // ✅ Controlled by dropdown
  const [total, setTotal] = useState(0);

  const { getSumbitedTask } = useApi();

  useEffect(() => {
    const fetchSubmissions = async () => {
      setLoading(true);
      try {
        const { submissions, total } = await getSumbitedTask(
          user.email,
          page,
          limit
        );
        setSubmissions(submissions);
        setTotal(total);
      } catch (err) {
        setError("Failed to load submissions.");
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchSubmissions();
    }
  }, [user, page, limit]);

  const totalPages = Math.ceil(total / limit); 

  return (
    <Container>
      <div className="min-h-screen md:my-12 px-4 flex items-start justify-center">
        <div className="border-2 p-5 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transition-all w-full">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-8 text-center">
            My Submissions
          </h2>
          <div className="flex justify-end mb-4">
            <label className="mr-2 font-medium text-gray-700 dark:text-gray-300">
              Items per page:
            </label>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1); // Reset to first page on change
              }}
              className="border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-sm dark:bg-gray-800 dark:text-gray-100"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
            </select>
          </div>

          {loading ? (
            <div className="flex justify-center items-center">
              <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
            </div>
          ) : error ? (
            <p className="text-red-500 text-center text-lg font-medium">
              {error}
            </p>
          ) : submissions.length === 0 ? (
            <p className="text-gray-600 text-center text-lg font-medium">
              No submissions found.
            </p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-300 dark:border-gray-600">
                      <th className="px-4 py-4 text-left">Task Title</th>
                      <th className="px-4 py-4 text-left">Submission Date</th>
                      <th className="px-4 py-4 text-left">Details</th>
                      <th className="px-4 py-4 text-left">Pay</th>
                      <th className="px-4 py-4 text-left">Buyer</th>
                      <th className="px-4 py-4 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.map((submission, index) => (
                      <tr key={index} className="border-b dark:border-gray-600">
                        <td className="px-4 py-4">{submission.task_title}</td>
                        <td className="px-4 py-4">
                          {new Date(
                            submission.submission_date
                          ).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4 max-w-xs truncate">
                          {submission.submission_details}
                        </td>
                        <td className="px-4 py-4">
                          ${submission.payable_amount}
                        </td>
                        <td className="px-4 py-4">{submission.buyer_name}</td>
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

              {/* ✅ Pagination Controls */}
              <div className="flex justify-center mt-6 gap-4">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="text-lg font-medium text-gray-800 dark:text-gray-200">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() =>
                    setPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={page === totalPages}
                  className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </Container>
  );
};

export default MySubmissions;
