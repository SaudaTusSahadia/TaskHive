import React, { useState, useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { Edit, Trash2, LoaderCircle, FileText, Upload } from "lucide-react";
import clsx from "clsx";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SingleTaskCard = ({ task, setTasks, index }) => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    task_title: task.task_title,
    task_detail: task.task_detail,
    submission_info: task.submission_info,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${task._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (result.modifiedCount > 0) {
        setTasks((prev) =>
          prev.map((t) => (t._id === task._id ? { ...t, ...formData } : t))
        );
        setIsEditing(false);
        toast('Task Updated Successfully!', {
            position: "top-right",
            autoClose: 3000,
            type: "success",
            });
      } else {
        toast.error("Failed to update task.", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (err) {
      toast.error("Error updating task.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_URL}/tasks/${task._id}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (result.deletedCount > 0) {
        if (!task.is_completed) {
          const refundAmount = task.required_workers * task.payable_amount;
          await fetch(`${import.meta.env.VITE_URL}/users/add-coins/${user.email}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: refundAmount }),
          });
        }

        setTasks((prev) => prev.filter((t) => t._id !== task._id));
        toast.success("Task deleted successfully!", {
          position: "top-right",
        });
      } else {
        toast.error(" Failed to delete task.", {
          position: "top-right",
        });
      }
    } catch (err) {
      toast.error(" Error deleting task.", {
        position: "top-right",
      });
    } finally {
      setLoading(false);
      setIsConfirmingDelete(false);
    }
  };

  return (
    <>
      <tr
        className={clsx(
          "border-t border-gray-300 dark:border-gray-600 transition-all duration-200 hover:shadow-lg",
          index % 2 === 0 ? "border-opacity-50" : "border-opacity-100"
        )}
      >
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200 max-w-xs truncate">
          {task.task_title}
        </td>
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200 max-w-xs truncate">
          {task.task_detail}
        </td>
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
          {task.required_workers}
        </td>
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
          ${task.payable_amount}
        </td>
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
          ${task.total_cost}
        </td>
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
          {new Date(task.completion_date).toLocaleDateString()}
        </td>
        <td className="px-4 py-4 text-gray-800 dark:text-gray-200 max-w-xs truncate">
          {task.submission_info}
        </td>
        <td className="px-4 py-4 flex gap-3">
          <button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className={clsx(
              "p-2 border-2 border-indigo-500 dark:border-indigo-400 text-indigo-500 dark:text-indigo-400 rounded-lg hover:border-indigo-600 dark:hover:border-indigo-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-all duration-200",
              loading && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Edit Task"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => setIsConfirmingDelete(true)}
            disabled={loading}
            className={clsx(
              "p-2 border-2 border-red-500 dark:border-red-400 text-red-500 dark:text-red-400 rounded-lg hover:border-red-600 dark:hover:border-red-300 hover:text-red-600 dark:hover:text-red-300 transition-all duration-200",
              loading && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Delete Task"
          >
            {loading ? <LoaderCircle className="animate-spin" size={18} /> : <Trash2 size={18} />}
          </button>
        </td>
      </tr>

      {/* Update Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 dark:bg-opacity-70">
          <div className="max-w-lg w-full p-6 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Edit className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
              Update Task
            </h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                  Task Title
                </label>
                <input
                  name="task_title"
                  type="text"
                  required
                  value={formData.task_title}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200"
                  aria-label="Task Title"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                  Task Detail
                </label>
                <textarea
                  name="task_detail"
                  required
                  value={formData.task_detail}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200 resize-y"
                  rows="4"
                  aria-label="Task Detail"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                  <Upload className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                  Submission Info
                </label>
                <input
                  name="submission_info"
                  type="text"
                  required
                  value={formData.submission_info}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200"
                  aria-label="Submission Info"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className={clsx(
                    "flex-1 flex items-center justify-center gap-2 border-2 border-blue-500 dark:border-blue-400 text-blue-500 dark:text-blue-400 py-2 rounded-lg hover:border-blue-600 dark:hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-300 transition-all duration-200",
                    loading && "opacity-50 cursor-not-allowed"
                  )}
                  aria-label="Save Changes"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Edit className="w-5 h-5" />
                      Save
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-all duration-200"
                  aria-label="Cancel"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isConfirmingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 dark:bg-opacity-70">
          <div className="max-w-md w-full p-6 border-2 border-red-500 dark:border-red-400 rounded-2xl shadow-2xl transform transition-all duration-300">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Trash2 className="w-6 h-6 text-red-500 dark:text-red-400" />
              Confirm Delete
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Are you sure you want to delete the task "{task.task_title}"?
              {task.is_completed ? " This action cannot be undone." : " You will be refunded $" + (task.required_workers * task.payable_amount) + "."}
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleDelete}
                disabled={loading}
                className={clsx(
                  "flex-1 flex items-center justify-center gap-2 border-2 border-red-500 dark:border-red-400 text-red-500 dark:text-red-400 py-2 rounded-lg hover:border-red-600 dark:hover:border-red-300 hover:text-red-600 dark:hover:text-red-300 transition-all duration-200",
                  loading && "opacity-50 cursor-not-allowed"
                )}
                aria-label="Confirm Delete"
              >
                {loading ? (
                  <>
                    <LoaderCircle className="w-5 h-5 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-5 h-5" />
                    Delete
                  </>
                )}
              </button>
              <button
                onClick={() => setIsConfirmingDelete(false)}
                className="flex-1 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-all duration-200"
                aria-label="Cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      
    </>
  );
};

export default SingleTaskCard;