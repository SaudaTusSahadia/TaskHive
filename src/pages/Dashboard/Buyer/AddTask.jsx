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
import Container from "../../../utils/Container";
import { ErrorToast, SuccessToast } from "../../../utils/ToastShow";
import useApi from "../../../Api/useApi";

const AddTask = () => {
  const { user, coinLoader, setCoinLoader } = useContext(AuthContext);
  const navigate = useNavigate();
  const {postAddTask,patchDeductUserCoin}=useApi();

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

    try {
      const requiredWorkers = parseInt(formData.required_workers);
      const payableAmount = parseFloat(formData.payable_amount);
      const totalCost = requiredWorkers * payableAmount;

      //  Not enough coins
      if (user.coins < totalCost) {
        ErrorToast("Not enough coins. Please purchase more.");
        navigate("/dashboard/purchase");
        setLoading(false);
        return;
      }

      //  Enough coins - create task
      const newTask = {
        ...formData,
        required_workers: requiredWorkers,
        payable_amount: payableAmount,
        buyer_email: user.email,
        buyer_name: user.name,
        total_cost: totalCost,
        created_at: new Date(),
      };



      const result = await postAddTask(newTask,user.email);

      if (result.insertedId) {

        await patchDeductUserCoin({ amount: totalCost },user.email);



        SuccessToast("Task added successfully!");
        setCoinLoader(!coinLoader);
        navigate("/dashboard/mytasks");
        resetForm();
      } else {
        ErrorToast("Failed to add task.");
      }
    } catch (err) {
      console.error("Task creation error:", err);
      ErrorToast("Something went wrong while adding the task.");
    }

    setLoading(false);
  };

  const handleImageUpload = async (file) => {
    if (!file) return;

    const formDataImg = new FormData();
    formDataImg.append("image", file);

    const imgbbApiKey = "0d468fd146d3353f662f2d4379c55ac5";

    try {
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        {
          method: "POST",
          body: formDataImg,
        }
      );

      const data = await res.json();
      if (data.success) {
        setFormData((prev) => ({
          ...prev,
          task_image_url: data.data.url,
        }));
      } 
    } catch (error) {
      ErrorToast("❌ Image upload error.");
    }
  };

  return (
    <Container>
      <div className="min-h-screen my-12 px-4 flex items-center justify-center">
        <div className=" w-full  p-8 border-2 border-blue-500 rounded-2xl shadow-2xl transform transition-all duration-300">
          <h2 className="text-4xl font-extrabold text-blue-600 mb-8 flex items-center justify-center gap-3">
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
            {/* Image Upload */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold text- flex items-center gap-2 mb-2">
                <Image className="w-5 h-5 text-indigo-500" />
                Upload Task Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e.target.files[0])}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                aria-label="Upload Image"
              />
              {formData.task_image_url && (
                <img
                  src={formData.task_image_url}
                  alt="Preview"
                  className="mt-3 w-32 h-32 object-cover rounded"
                />
              )}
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
        </div>
      </div>
    </Container>
  );
};

export default AddTask;
