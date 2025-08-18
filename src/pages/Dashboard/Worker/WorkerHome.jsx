import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { FileText, Clock, DollarSign, LoaderCircle } from "lucide-react";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";

const WorkerHome = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    pendingSubmissions: 0,
    totalEarnings: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [approvedSubmissions, setApprovedSubmissions] = useState([]);
  const {getApprovedSubmission, getWorkerStat}=useApi();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // const res = await fetch(
        //   `${import.meta.env.VITE_URL}/tasks/stats/worker/${user.email}`
        // );
        const data = await getWorkerStat(user.email);
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load statistics.");
        setLoading(false);
      }
    };

    const fetchApprovedSubmissions = async () => {
      try {
        // const res = await fetch(
        //   `${import.meta.env.VITE_URL}/submissions/approved/${user.email}`
        // );
        const data = await getApprovedSubmission(user.email);
        setApprovedSubmissions(data);
      } catch (err) {
        console.error("Failed to load approved submissions");
      }
    };

    if (user?.email) {
      fetchStats();
      fetchApprovedSubmissions();
    }
  }, [user]);

  return (
    <Container >
      <div className="min-h-screen  flex flex-col items-center gap-5">
        <div className="w-full p-8 boxcss ">
          <h2 className="headercss gap-5 text-indigo-500">
            <FileText />
            Worker Dashboard
          </h2>

          {loading ? (
            <div className="flex justify-center items-center">
              <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
            </div>
          ) : error ? (
            <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">
              {error}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Total Submissions */}
              <Card
                icon={<FileText />}
                title="Total Submissions"
                value={stats.totalSubmissions}
              />
              {/* Pending Submissions */}
              <Card
                icon={<Clock />}
                title="Pending Submissions"
                value={stats.pendingSubmissions}
              />
              {/* Total Earnings */}
              <Card
                icon={<DollarSign />}
                title="Total Earnings"
                value={`$${stats.totalEarnings.toFixed(2)}`}
              />
            </div>
          )}

          {/* ✅ Approved Submissions Table */}
          <div className="w-full mt-8 boxcss cardbg">
            <h3 className="headercss">
              ✅ Approved Submissions
            </h3>
            {approvedSubmissions.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 text-center">
                No approved submissions found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left border border-gray-300 dark:border-gray-700">
                  <thead className="bg-blue-100 dark:bg-blue-800 text-gray-700 dark:text-gray-200">
                    <tr>
                      <th className="p-3 border">Task Title</th>
                      <th className="p-3 border">Payable Amount</th>
                      <th className="p-3 border">Buyer Name</th>
                      <th className="p-3 border">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
                    {approvedSubmissions.map((submission) => (
                      <tr
                        key={submission._id}
                        className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                      >
                        <td className="p-3 border">{submission.task_title}</td>
                        <td className="p-3 border">
                          ${submission.payable_amount}
                        </td>
                        <td className="p-3 border">{submission.buyer_name}</td>
                        {/* <td className="p-3 border">{submission.buyer_email}</td> */}
                        <td className="p-3 border">
                          <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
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
      </div>
    </Container>
  );
};

const Card = ({ icon, title, value }) => (
  <div className="boxcss cardbg">
    <div className="p-6  rounded-lg h-full ">
      <h3 className="text-2xl font-semibold flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <p className="text-4xl font-bold  mt-4">
        {value}
      </p>
    </div>
  </div>
);

export default WorkerHome;
