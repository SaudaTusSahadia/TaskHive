import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { Receipt, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import Container from "../../../utils/Container";
import useApi from "../../../Api/useApi";

const PaymentHistory = () => {
  const { user } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { getThePaymentHistory } = useApi();

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const data = await getThePaymentHistory(user.email);

        setPayments(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load payment history.");
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchPayments();
    }
  }, [user]);

  return (
    <Container>
      <div className="min-h-screen px-4 flex items-start justify-center">
        <div className=" w-full  p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
          <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-200 mb-8 flex items-center justify-center gap-3">
            <Receipt className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
            Payment History
          </h2>
          {loading ? (
            <div className="flex justify-center items-center">
              <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
            </div>
          ) : error ? (
            <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">
              {error}
            </p>
          ) : payments.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400 text-center text-lg font-medium">
              No payment history found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-300 dark:border-gray-600">
                    <th className="px-4 py-4 text-left font-semibold">
                      Task Title
                    </th>
                    <th className="px-4 py-4 text-left font-semibold">
                      Paid To
                    </th>
                    <th className="px-4 py-4 text-left font-semibold">
                      Amount
                    </th>
                    <th className="px-4 py-4 text-left font-semibold">Buyer</th>
                    <th className="px-4 py-4 text-left font-semibold">Date</th>
                    <th className="px-4 py-4 text-left font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((p, index) => (
                    <tr
                      key={p._id}
                      className={clsx(
                        "border-b border-gray-300 dark:border-gray-600",
                        index % 2 === 0
                          ? "bg-white dark:bg-gray-900"
                          : "bg-gray-50 dark:bg-gray-800"
                      )}
                    >
                      <td className="px-4 py-4">{p.task_title}</td>
                      <td className="px-4 py-4">
                        {p.worker_name || p.worker_email}
                      </td>
                      <td className="px-4 py-4">${p.payable_amount}</td>
                      <td className="px-4 py-4">
                        {p.payment_email || p.buyer_email}
                      </td>
                      <td className="px-4 py-4">
                        {new Date(p.submission_date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-4 capitalize text-green-600 font-semibold">
                        {p.submission_status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default PaymentHistory;
