import React, { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../../context/AuthContext";
import {
  PlusCircle,
  FileText,
  Users,
  DollarSign,
  Calendar,
  Upload,
  Image,
  LoaderCircle,
} from "lucide-react";
import clsx from "clsx";
import { toast, ToastContainer } from "react-toastify";

const AddTask = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    task_title: "",
    task_detail: "",
    required_workers: "",
    payable_amount: "",
    completion_date: "",
    submission_info: "",
    task_image_url: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      task_title: "",
      task_detail: "",
      required_workers: "",
      payable_amount: "",
      completion_date: "",
      submission_info: "",
      task_image_url: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const totalCost = parseInt(formData.required_workers) * parseInt(formData.payable_amount);

    const userRes = await fetch(`${import.meta.env.VITE_URL}/users/${user.email}`);
    const userData = await userRes.json();

    if (userData.coins < totalCost) {
      alert("Not enough coins. Please purchase more.");
      navigate("/dashboard/purchase");
      setLoading(false);
      return;
    }

    const newTask = {
      ...formData,
      buyer_email: user.email,
      total_cost: totalCost,
      created_at: new Date(),
    };

    const taskRes = await fetch(`${import.meta.env.VITE_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });

    const result = await taskRes.json();

    if (result.insertedId) {
      toast.success("Task added successfully!");
      await fetch(`${import.meta.env.VITE_URL}/users/deduct-coins/${user.email}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalCost }),
      });
      resetForm();
    } else {
      alert("❌ Failed to add task.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen my-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-blue-600 mb-8 flex items-center gap-3">
          <PlusCircle className="w-8 h-8 text-blue-600" />
          Add New Task
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Task Title */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-indigo-500" />
              Task Title
            </label>
            <input
              name="task_title"
              type="text"
              required
              value={formData.task_title}
              onChange={handleChange}
              placeholder="e.g. Watch my YouTube video and comment"
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
              aria-label="Task Title"
            />
          </div>

          {/* Task Detail */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-indigo-500" />
              Task Detail
            </label>
            <textarea
              name="task_detail"
              required
              value={formData.task_detail}
              onChange={handleChange}
              placeholder="Detailed description..."
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200 resize-y"
              rows="5"
              aria-label="Task Detail"
            />
          </div>

          {/* Required Workers & Payable */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-indigo-500" />
                Required Workers
              </label>
              <input
                name="required_workers"
                type="number"
                required
                value={formData.required_workers}
                onChange={handleChange}
                placeholder="e.g. 100"
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                aria-label="Required Workers"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-indigo-500" />
                Payable Amount (Per Worker)
              </label>
              <input
                name="payable_amount"
                type="number"
                required
                value={formData.payable_amount}
                onChange={handleChange}
                placeholder="e.g. 10"
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                aria-label="Payable Amount per Worker"
              />
            </div>
          </div>

          {/* Completion Date */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              Completion Date
            </label>
            <input
              name="completion_date"
              type="date"
              required
              value={formData.completion_date}
              onChange={handleChange}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
              aria-label="Completion Date"
            />
          </div>

          {/* Submission Info */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
              <Upload className="w-5 h-5 text-indigo-500" />
              What Should Worker Submit?
            </label>
            <input
              name="submission_info"
              type="text"
              required
              value={formData.submission_info}
              onChange={handleChange}
              placeholder="e.g. Screenshot / Proof link"
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
              aria-label="Submission Info"
            />
          </div>

          {/* Image URL */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
              <Image className="w-5 h-5 text-indigo-500" />
              Task Image URL
            </label>
            <input
              name="task_image_url"
              type="text"
              value={formData.task_image_url}
              onChange={handleChange}
              placeholder="Paste image URL"
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
              aria-label="Task Image URL"
            />
          </div>

          {/* Submit Button */}
          <button
            disabled={loading}
            type="submit"
            className={clsx(
              "w-full flex items-center justify-center gap-2 border-2 border-blue-500 text-blue-600 py-3 px-4 rounded-lg hover:bg-blue-50 hover:border-blue-600 hover:text-blue-700 transition-all duration-200 font-semibold",
              loading && "opacity-50 cursor-not-allowed"
            )}
            aria-label={loading ? "Adding Task" : "Add Task"}
          >
            {loading ? (
              <>
                <LoaderCircle className="w-5 h-5 animate-spin text-blue-600" />
                Adding...
              </>
            ) : (
              <>
                <PlusCircle className="w-5 h-5" />
                Add Task
              </>
            )}
          </button>
        </form>
        <ToastContainer />
      </div>
    </div>
  );
};

export default AddTask;