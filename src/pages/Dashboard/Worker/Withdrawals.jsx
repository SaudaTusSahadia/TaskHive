import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { DollarSign, CheckCircle, LoaderCircle } from "lucide-react";
import clsx from "clsx";

const Withdrawals = () => {
  const { user } = useContext(AuthContext);
  const [coins, setCoins] = useState(0);
  const [withdrawalCoin, setWithdrawalCoin] = useState(0);
  const [withdrawalAmount, setWithdrawalAmount] = useState(0);
  const [paymentSystem, setPaymentSystem] = useState("Bkash");
  const [accountNumber, setAccountNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_URL}/users/${user.email}`);
        const data = await res.json();
        setCoins(data.coins || 0);
        setLoading(false);
      } catch (err) {
        setError("Failed to load user data.");
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchUser();
    }
  }, [user]);

  useEffect(() => {
    const amount = Math.floor(withdrawalCoin / 20);
    setWithdrawalAmount(amount > withdrawalCoin ? 0 : amount);
  }, [withdrawalCoin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (withdrawalCoin < 200 || withdrawalCoin > coins) {
      setError("Minimum 200 coins required or insufficient balance.");
      return;
    }

    setSubmitting(true);
    try {
      const withdrawal = {
        worker_email: user.email,
        worker_name: user.name || user.email.split("@")[0],
        withdrawal_coin: withdrawalCoin,
        withdrawal_amount: withdrawalAmount,
        payment_system: paymentSystem,
        withdraw_date: new Date().toISOString(),
        status: "pending",
      };

      const res = await fetch(`${import.meta.env.VITE_URL}/withdrawals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(withdrawal),
      });
      const result = await res.json();

      if (res.status === 201) {
        setCoins(coins - withdrawalCoin);
        setWithdrawalCoin(0);
        setAccountNumber("");
        setError(null);
      } else {
        setError("Failed to process withdrawal.");
      }
    } catch (err) {
      setError("Error submitting withdrawal.");
    } finally {
      setSubmitting(false);
    }
  };

  const canWithdraw = coins >= 200;

  return (
    <div className="min-h-screen md:my-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3">
          <DollarSign className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          Withdrawals
        </h2>
        {loading ? (
          <div className="flex justify-center items-center">
            <LoaderCircle className="w-10 h-10 text-blue-500 dark:text-blue-400 animate-spin" />
          </div>
        ) : error ? (
          <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">{error}</p>
        ) : (
          <>
            <div className="mb-8 p-6 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Total Earnings
              </h3>
              <p className="text-3xl font-bold text-gray-700 dark:text-gray-300">
                {coins} Coins (${(coins / 20).toFixed(2)} USD)
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Coins to Withdraw
                </label>
                <input
                  type="number"
                  value={withdrawalCoin}
                  onChange={(e) => setWithdrawalCoin(Math.max(0, Math.min(coins, Number(e.target.value))))}
                  className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200 mt-2"
                  min="0"
                  placeholder="Enter coins to withdraw"
                />
              </div>
              <div>
                <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Withdrawal Amount ($)
                </label>
                <input
                  type="number"
                  value={withdrawalAmount}
                  readOnly
                  className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 cursor-not-allowed mt-2"
                />
              </div>
              <div>
                <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Select Payment System
                </label>
                <select
                  value={paymentSystem}
                  onChange={(e) => setPaymentSystem(e.target.value)}
                  className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200 mt-2"
                >
                  <option value="Bkash">Bkash</option>
                  <option value="Rocket">Rocket</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Account Number
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-all duration-200 mt-2"
                  placeholder="Enter account number"
                />
              </div>
              {!canWithdraw ? (
                <p className="text-red-500 dark:text-red-400 text-center text-lg font-medium">
                  Insufficient coins (Minimum 200 coins required).
                </p>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className={clsx(
                    "w-full p-3 border-2 border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg hover:border-blue-600 dark:hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-200 flex items-center justify-center gap-2",
                    submitting && "opacity-50 cursor-not-allowed"
                  )}
                  aria-label="Withdraw"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={18} />
                      Withdraw
                    </>
                  )}
                </button>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Withdrawals;