import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../../context/AuthContext";
import SingleTaskCard from "./SingleTaskCard";
import { List, LoaderCircle, ClipboardList } from "lucide-react";
import { motion } from "framer-motion";
import useApi from "../../../Api/useApi";
import Container from "../../../utils/Container";

const MyTask = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { getTheBuyerAddedTask } = useApi();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTheBuyerAddedTask(user.email); 
        console.log(data);
        // Optional: sort by date if needed
        const sortedTasks = data.sort(
          (a, b) => new Date(b.completion_date) - new Date(a.completion_date)
        );
        setTasks(sortedTasks);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load tasks.");
        setLoading(false);
      }
    };

    if (user?.email) fetchTasks();
  }, [user?.email]);

  return (
    <Container>
      <motion.div
        className="min-h-screen px-4 flex items-start justify-center bg-base-200"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="md:p-10 w-full bg-white dark:bg-gray-800 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-lg"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-6 justify-center">
            <ClipboardList className="w-8 h-8 text-indigo-500" />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
              My Tasks
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-10">
              <LoaderCircle className="w-10 h-10 text-blue-500 animate-spin" />
            </div>
          ) : error ? (
            <p className="text-red-500 text-center text-lg font-semibold">
              {error}
            </p>
          ) : tasks.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400 text-center text-lg font-medium">
              No tasks found.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Details
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Workers
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Pay/Worker
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Total
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Due Date
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Submission
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                  {tasks.map((task, index) => (
                    <SingleTaskCard
                      key={task._id}
                      task={task}
                      setTasks={setTasks}
                      index={index}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default MyTask;
