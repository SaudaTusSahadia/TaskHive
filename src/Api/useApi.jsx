import React, { useContext } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";



const useApi = () => {
  const axiosSecure = useAxiosSecure();

  const getAdminHomeData = async (email) => {
    const res = await axiosSecure.get(`/admin/homeData?email=${email}`);
    console.log(email);
    return res.data;
  };

  const approveWithdrawal = async (withdrawalId, worker_email, worker_name, withdrawal_coin, email) => {
    await axiosSecure.patch(`/admin/withdrawals?withdrawalId=${withdrawalId}&email=${email}`, {
      worker_email,
      worker_name,
      withdrawal_coin
    });
  };

  const getAllTasks = async (email) => {
    const res = await axiosSecure.get(`/admin/tasks?email=${email}`);
    return res.data;
  };

  const deleteTask = async (id, email) => {
    const res = await axiosSecure.delete(`/admin/tasks/${id}?email=${email}`);
    return res.data;
  };

  const getAllUsers = async (email) => {
    const res = await axiosSecure.get(`/users?email=${email}`);
    return res.data;
  };

  const deleteUser = async (id, email) => {
    const res = await axiosSecure.delete(`/users/${id}?email=${email}`);
    return res.data;
  };

  const updateUserRole = async (id, role, email) => {
    const res = await axiosSecure.patch(`/updateUserRole/${id}?email=${email}`, { role });
    return res.data;
  };
  const postAddTask = (newTask, email) => {
    return axiosSecure.post(`/postAddTask?email=${email}`, newTask).then(res => res.data)
  };

  const patchDeductUserCoin = ({ amount: totalCost }, email) => {
    return axiosSecure.patch(`/patchDeductUserCoin?email=${email}`, { amount: totalCost }).then(res => res.data)
  };
  const getPendingSubmission = (email) => {
    return axiosSecure
      .get(`/submissions/pending?email=${email}`)
      .then((res) => res.data);
  };

  const getTheBuyerStatus = (email) => {
    return axiosSecure
      .get(`/stats/buyer?email=${email}`)
      .then((res) => res.data);
  };

  const patchApproveTheSession = ({ taskId, worker_email, payment_email }) => {
    return axiosSecure.patch(`/submission/approve?email=${payment_email}`, {
      taskId,
      worker_email,
      payment_email
    }).then((res) => res.data);

  };

  const patchRejectTheSession = ({ taskId, worker_email, buyer_name, task_title, email }) => {
    return axiosSecure
      .patch(`/submission/reject?email=${email}`, {
        taskId,
        worker_email,
        buyer_name,
        task_title,
      })
      .then((res) => res.data);
  };

  const patchTheUserCoin = (coin, email) => {
    return axiosSecure
      .patch(`/patchTheUserCoin?email=${email}`, { coin })
      .then((res) => res.data);
  };
  const postThePaymentHistory = (info, email) => {
    return axiosSecure
      .post(`/postThePaymentHistory?email=${email}`, { info })
      .then((res) => res.data);
  }
  const getTheBuyerAddedTask = (email) => {
    return axiosSecure
      .get(`/getTheBuyerAddedTask?email=${email}`)
      .then((res) => res.data);
  };

  const getThePaymentHistory = (email) => {
    return axiosSecure
      .get(`/getThePaymentHistory?email=${email}`,)
      .then((res) => res.data);
  }

    const patchTheTask= async(id,formData,email)=>{
    const res = await axiosSecure.patch(`/tasks/${id}?email=${email}`,formData);
    return res.data;
  }

    const deleteTheTask= async(id,email)=>{
    const res = await axiosSecure.delete(`/tasks/${id}?email=${email}`);
    return res.data;
  }

  const patchTheRefundTheCoins = async (email, refundAmount) => {
  const res = await axiosSecure.patch(
    `/patchTheRefundTheCoins?email=${email}`,
    { amount: refundAmount } // <-- wrap in object
  );
  return res.data;
};

const getSumbitedTask = async (email, page = 1, limit = 10) => {
  const res = await axiosSecure.get(`/getSumbitedTask`, {
    params: { email, page, limit },
  });
  return res.data;
};
  const tasksSubmission = async (tasksSubmission,email) => {
    const res = await axiosSecure.post(`/tasksSubmission?email=${email}`, tasksSubmission);
    return res.data;
  };

    const getTaskDetails = async (taskId,email) => {
    return axiosSecure.get(`/tasks/${taskId}?email=${email}`).then(res => res.data)
  };

    const getTheAvailableTaskForWorker = (email) => {
    return axiosSecure
      .get(`/tasks/available?email=${email}`)
      .then((res) => res.data);
  };

    const getUserByEmail = async (email) => {
    const res = await axiosSecure.get(`/usersWithdraw/${email}?email=${email}`);
    return res.data;
  };

    const postWithdrawal = async (withdrawal,email) => {
    const res = await axiosSecure.post(`/withdrawals?eamil=${email}`, withdrawal);
    return res.data;
  };

    const getApprovedSubmission = async (email) => {
    return axiosSecure.get(`/submissions/approved/${email}?email=${email}`).then(res => res.data)
  };

    const getWorkerStat = async (email) => {
    return axiosSecure.get(`/tasks/stats/worker/${email}?email=${email}`).then(res => res.data)
  };

  const getUserNotifications = async (email) => {
    return axiosSecure.get(`/notifications/${email}?email=${email}`).then(res => res.data)
  };

 const topWorkers = async () => {
    const res = await axiosSecure.get(`/topWorkers`);
    return res.data;
  };

  return {
    getAdminHomeData,
    approveWithdrawal,
    getAllTasks,
    deleteTask,
    getAllUsers,
    deleteUser,
    updateUserRole,
    postAddTask,
    patchDeductUserCoin,
    getPendingSubmission,
    getTheBuyerStatus,
    patchApproveTheSession,
    patchRejectTheSession,
    patchTheUserCoin,
    postThePaymentHistory,
    getTheBuyerAddedTask,
    getThePaymentHistory,
    patchTheTask,
    deleteTheTask,
    patchTheRefundTheCoins,
    getSumbitedTask,
    tasksSubmission,
    getTaskDetails,
    getTheAvailableTaskForWorker,
    getUserByEmail,
    postWithdrawal,
    getApprovedSubmission,
    getWorkerStat,
    getUserNotifications,
topWorkers,




  };
};

export default useApi;
