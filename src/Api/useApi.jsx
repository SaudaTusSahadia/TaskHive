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


  return {
    getAdminHomeData,
    approveWithdrawal,
    getAllTasks,
    deleteTask,
    getAllUsers,
    deleteUser,
    updateUserRole





  };
};

export default useApi;
