import React, { useContext, useEffect, useState } from "react";
import Container from "../../../utils/Container";
import {
  Users,
  User,
  DollarSign,
  CreditCard,
  LoaderCircle,
} from "lucide-react";
import clsx from "clsx";
import { AuthContext } from "../../../context/AuthContext";
import useApi from "../../../Api/useApi";
import Loader from "../../Others/Loader";

const AdminHome = () => {
  const { getAdminHomeData, approveWithdrawal } = useApi();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAdminHomeData(user.email);
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch admin data", error);
      } finally {
        setLoading(false);
      }
    }

    if (user.email) {
      fetchData();
    }
  }, [user?.email]);

  if (loading) {
    return (
      <Container>
        <Loader></Loader>
      </Container>
    );
  }

  return (
    <Container className="min-h-screen custombg">
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <StatCard
          icon={<Users />}
          label="Total Workers"
          value={stats?.totalWorkers}
        />
        <StatCard
          icon={<User />}
          label="Total Buyers"
          value={stats?.totalBuyers}
        />
        <StatCard
          icon={<DollarSign />}
          label="Total Coins"
          value={stats?.totalCoins}
        />
        <StatCard
          icon={<CreditCard />}
          label="Total Payments"
          value={stats?.totalPayments}
        />
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Pending Withdrawals</h2>
        {stats?.pendingWithdrawals.length === 0 ? (
          <p>No pending requests.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="border-b">
                  {[
                    "Worker",
                    "Amount",
                    "Method",
                    "Account",
                    "Requested At",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th key={h} className="px-4 py-2 text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats?.pendingWithdrawals.map((w) => (
                  <tr key={w._id} className="border-b hover:bg-base-100">
                    <td className="px-4 py-2">{w.worker_name}</td>
                    <td className="px-4 py-2">{w.withdrawal_coin} coins</td>
                    <td className="px-4 py-2">{w.payment_system}</td>
                    <td className="px-4 py-2">{w.account_number}</td>
                    <td className="px-4 py-2">
                      {new Date(w.withdraw_date).toLocaleString()}
                    </td>
                    <td className="px-4 py-2">{w.status}</td>
                    <td className="px-4 py-2">
                      <button
                        className="px-3 py-1 bg-green-500  rounded hover:bg-green-600"
                        onClick={async () => {
                          await approveWithdrawal(
                            w._id,
                            w.worker_email,
                            w.worker_name,
                            w.withdrawal_coin,
                            user.email
                          );
                          setStats((prev) => ({
                            ...prev,
                            pendingWithdrawals: prev.pendingWithdrawals.filter(
                              (r) => r._id !== w._id
                            ),
                          }));
                        }}
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Container>
  );
};

const StatCard = ({ icon, label, value }) => (
  <div className="flex items-center boxcss cardbg  text-primary">
    <div className="text-indigo-500 mr-4">{icon}</div>
    <div>
      <p className="text-lg font-medium">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

export default AdminHome;
