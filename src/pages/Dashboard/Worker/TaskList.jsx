import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { Eye, LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router";
import clsx from "clsx";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";

const TaskList = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { getTheAvailableTaskForWorker } = useApi();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // const res = await fetch(`${import.meta.env.VITE_URL}/tasks/available`);
        const data = await getTheAvailableTaskForWorker(user.email);
        console.log(data);
        setTasks(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load tasks.");
        setLoading(false);
      }
    };

    if (user?.email) fetchTasks();
  }, [user?.email]);

  return (
    <Container>
      <div className="min-h-screen px-4 flex items-center justify-center">
        <div className="w-full p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
          <h2 className="text-4xl text-center font-extrabold text-gray-900 dark:text-gray-100 mb-8 flex justify-center items-center gap-3">
            Available Tasks
          </h2>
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
                <div
                  key={task._id}
                  className="p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 rounded-lg hover:scale-105 transition-transform duration-300"
                >
                  <div className="p-6 bg-white dark:bg-gray-800 rounded-lg h-full">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      {task.task_title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                      Buyer: {task.buyer_name}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                      Due: {new Date(task.completion_date).toLocaleDateString()}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                      Pay: ${task.payable_amount}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Workers Needed: {task.required_workers}
                    </p>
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
