import React, { useContext, useEffect, useState } from "react";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";
import { Trash2, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import Loader from "../../Others/Loader";
import { AuthContext } from "../../../context/AuthContext";
import { ErrorToast, SuccessToast } from "../../../utils/ToastShow";
import { FaUser } from "react-icons/fa";

const ManageUsers = () => {
  const { getAllUsers, deleteUser, updateUserRole } = useApi();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const {user}=useContext(AuthContext);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await getAllUsers(user.email);
        setUsers(data);
      } catch (err) {
        ErrorToast("Failed to load users.");
      } finally {
        setLoading(false);
      }
    }
    if(user.email){
      fetchUsers();
    }
  }, [user.email]);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id,user.email);
        setUsers(users.filter((u) => u._id !== id));
        SuccessToast("User deleted successfully.");
      } catch (err) {
        ErrorToast("Failed to delete user.");
      }
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await updateUserRole(id, newRole,user.email);
      setUsers(users.map((u) => (u._id === id ? { ...u, role: newRole } : u)));
      SuccessToast("Role updated.");
    } catch (err) {
      ErrorToast("Failed to update role.");
    }
  };

  if (loading) {
    return (
      <Container>
        <Loader></Loader>
      </Container>
    );
  }

  return (
    <Container className="custombg">
      <h2 className="headercss text-sky-500 gap-5"><FaUser></FaUser>Manage Users</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full boxcss ">
          <thead className="bg-base-100">
            <tr>
              <th className="px-4 py-2">Photo</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Coins</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-t hover:bg-base-100 transition-all"
              >
                <td className="px-4 py-2">
                  <img
                    src={user.photoURL}
                    alt="User"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </td>
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user._id, e.target.value)}
                    className="border px-2 py-1 rounded bg-base-100"
                  >
                    <option value="admin">Admin</option>
                    <option value="buyer">Buyer</option>
                    <option value="worker">Worker</option>
                  </select>
                </td>
                <td className="px-4 py-2">{user.coins || 0}</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="text-red-600 hover:text-red-800"
                    title="Remove"
                  >
                    <Trash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Container>
  );
};

export default ManageUsers;
