import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { Eye, LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";
import {
  FaCalendarAlt,
  FaClipboardList,
  FaDollarSign,
  FaTasks,
  FaUsers,
  FaUserTie,
  FaSortAmountUp,
  FaSortAmountDown,
} from "react-icons/fa";

const TaskList = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // sorting states
  const [sortBy, setSortBy] = useState("completion_date");
  const [order, setOrder] = useState("asc");

  const { getTheAvailableTaskForWorker } = useApi();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTheAvailableTaskForWorker(
          user.email,
          sortBy,
          order
        );
        setTasks(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load tasks.");
        setLoading(false);
      }
    };

    if (user?.email) fetchTasks();
  }, [user?.email, sortBy, order]);

  return (
    <Container>
      <div className="min-h-screen px-4 flex flex-col items-center">
        <div className="w-full boxcss">
          {/* Header with Sorting Controls */}
            <h2 className="headercss flex items-center gap-2 text-indigo-500">
              <FaTasks /> Available Tasks
            </h2>
          <div className="flex flex-col md:flex-row justify-end items-center mb-6">

            {/* Sorting Controls */}
            <div className="flex items-center gap-3 mt-3 md:mt-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border rounded px-3 py-1 dark:bg-gray-800 dark:text-gray-100"
              >
                <option value="completion_date">Due Date</option>
                <option value="payable_amount">Payable Amount</option>
              </select>

              <button
                onClick={() => setOrder(order === "asc" ? "desc" : "asc")}
                className="p-2 rounded border bg-white dark:bg-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                {order === "asc" ? (
                  <FaSortAmountUp className="text-indigo-500" />
                ) : (
                  <FaSortAmountDown className="text-indigo-500" />
                )}
              </button>
            </div>
          </div>

          {/* Task Cards */}
          {loading ? (
            <div className="flex justify-center items-center">
              <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
            </div>
          ) : error ? (
            <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">
              {error}
            </p>
          ) : tasks.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400 text-center text-lg font-medium">
              No tasks available.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <div key={task._id} className="boxcss cardbg">
                  <div>
                    {/* Task Title */}
                    <div className="flex items-center gap-2 mb-2">
                      <FaClipboardList className="text-blue-600 dark:text-blue-400" />
                      <h3 className="text-xl font-semibold">
                        {task.task_title}
                      </h3>
                    </div>

                    {/* Buyer */}
                    <div className="flex items-center gap-2 mb-2">
                      <FaUserTie className="text-green-600 dark:text-green-400" />
                      <p>
                        Buyer:{" "}
                        <span className="font-medium">{task.buyer_name}</span>
                      </p>
                    </div>

                    {/* Due Date */}
                    <div className="flex items-center gap-2 mb-2">
                      <FaCalendarAlt className="text-pink-600 dark:text-pink-400" />
                      <p>
                        Due:{" "}
                        <span className="font-medium">
                          {new Date(
                            task.completion_date
                          ).toLocaleDateString()}
                        </span>
                      </p>
                    </div>

                    {/* Payment */}
                    <div className="flex items-center gap-2 mb-2">
                      <FaDollarSign className="text-yellow-600 dark:text-yellow-400" />
                      <p>
                        Pay:{" "}
                        <span className="font-semibold text-yellow-700 dark:text-yellow-300">
                          ${task.payable_amount}
                        </span>
                      </p>
                    </div>

                    {/* Workers Needed */}
                    <div className="flex items-center gap-2 mb-4">
                      <FaUsers className="text-purple-600 dark:text-purple-400" />
                      <p>
                        Workers Needed:{" "}
                        <span className="font-medium">
                          {task.required_workers}
                        </span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/dashboard/taskdetails/${task._id}`)
                    }
                    className="w-full p-2 border-2 border-indigo-500 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 rounded-lg hover:border-indigo-600 dark:hover:border-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-all duration-200 flex items-center justify-center gap-2"
                    aria-label="View Details"
                  >
                    <Eye size={18} /> View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default TaskList;
