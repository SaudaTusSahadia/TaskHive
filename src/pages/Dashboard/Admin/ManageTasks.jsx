import React, { useContext, useEffect, useState } from "react";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";
import { Trash2, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../../../context/AuthContext";
import Loader from "../../Others/Loader";
import { ErrorToast, SuccessToast } from "../../../utils/ToastShow";
import { FaTasks } from "react-icons/fa";

const ManageTasks = () => {
  const { getAllTasks, deleteTask } = useApi();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const {user}=useContext(AuthContext);

  useEffect(() => {
    async function fetchTasks() {
      try {
        const data = await getAllTasks(user.email);
        setTasks(data);
      } catch (error) {
        ErrorToast("Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    }
    if(user.email){
      fetchTasks();
    }
  }, [user.email]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure to delete this task?");
    if (!confirmDelete) return;

    try {
      await deleteTask(id,user.email);
      setTasks(tasks.filter((task) => task._id !== id));
      SuccessToast("Task deleted successfully.");
    } catch (err) {
      ErrorToast("Failed to delete task.");
    }
  };

  return (
    <Container className="custombg">
      <h2 className="headercss gap-5 text-sky-500"><FaTasks></FaTasks>Manage Tasks</h2>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader></Loader>
        </div>
      ) : tasks.length === 0 ? (
        <p className="text-gray-600 text-center">No tasks available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full boxcss ">
            <thead className="bg-base-100">
              <tr>
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Description</th>
                <th className="px-4 py-2">Buyer</th>
                <th className="px-4 py-2">Pay/Worker</th>
                <th className="px-4 py-2">Workers</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id} className="border-t hover:bg-base-100">
                  <td className="px-4 py-2">{task.task_title}</td>
                  <td className="px-4 py-2">{task.task_description}</td>
                  <td className="px-4 py-2">{task.buyer_email}</td>
                  <td className="px-4 py-2">${task.payable_amount}</td>
                  <td className="px-4 py-2">{task.required_workers}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleDelete(task._id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <Trash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
};

export default ManageTasks;
