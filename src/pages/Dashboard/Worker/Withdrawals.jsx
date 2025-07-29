import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { DollarSign, CheckCircle, LoaderCircle } from "lucide-react";
import Container from "../../../utils/Container";
import clsx from "clsx";
import { toast } from "react-toastify";
import useApi from "../../../Api/useApi";
import { SuccessToast } from "../../../utils/ToastShow";

const Withdrawals = () => {
  const { user } = useContext(AuthContext);
  const { getUserByEmail, postWithdrawal } = useApi();

  const [coins, setCoins] = useState(0);
  const [withdrawalCoin, setWithdrawalCoin] = useState(0);
  const [withdrawalAmount, setWithdrawalAmount] = useState(0);
  const [paymentSystem, setPaymentSystem] = useState("Bkash");
  const [accountNumber, setAccountNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const canWithdraw = coins >= 200;

  useEffect(() => {
    if (user?.email) {
      getUserByEmail(user.email)
        .then((data) => {
          setCoins(data.coins || 0);
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to load user data.");
          setLoading(false);
        });
    }
  }, [user, getUserByEmail]);

  useEffect(() => {
    const dollarAmount = Math.floor(withdrawalCoin / 20);
    setWithdrawalAmount(dollarAmount > withdrawalCoin ? 0 : dollarAmount);
  }, [withdrawalCoin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (withdrawalCoin < 200 || withdrawalCoin > coins) {
      setError("Minimum 200 coins required or insufficient balance.");
      return;
    }

    const withdrawal = {
      worker_email: user.email,
      worker_name: user.name || user.email.split("@")[0],
      withdrawal_coin: withdrawalCoin,
      withdrawal_amount: withdrawalAmount,
      payment_system: paymentSystem,
      account_number: accountNumber,
      withdraw_date: new Date().toISOString(),
      status: "pending",
    };

    try {
      setSubmitting(true);
      const result = await postWithdrawal(withdrawal,user.email);

      SuccessToast("Withdrawal request submitted!");
      setCoins(coins - withdrawalCoin);
      setWithdrawalCoin(0);
      setAccountNumber("");
      setError(null);
    } catch (err) {
      setError("Error submitting withdrawal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container>
      <div className="min-h-screen md:my-12 px-4 flex items-start justify-center">
        <div className="w-full p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3">
            <DollarSign className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            Withdrawals
          </h2>

          {loading ? (
            <div className="flex justify-center items-center">
              <LoaderCircle className="w-10 h-10 text-blue-500 animate-spin" />
            </div>
          ) : error ? (
            <p className="text-red-500 text-center text-lg">{error}</p>
          ) : (
            <>
              <div className="mb-8 p-6 border-2 border-gray-300 rounded-lg bg-white dark:bg-gray-800">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                  Total Earnings
                </h3>
                <p className="text-3xl font-bold text-gray-700 dark:text-gray-300">
                  {coins} Coins (${(coins / 20).toFixed(2)})
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-lg font-semibold">
                    Coins to Withdraw
                  </label>
                  <input
                    type="number"
                    defaultValue={withdrawalCoin}
                    onChange={(e) =>
                      setWithdrawalCoin(
                        Math.max(0, Math.min(coins, Number(e.target.value)))
                      )
                    }
                    className="w-full p-4 border-2 rounded-lg mt-2"
                    placeholder="Enter coins to withdraw"
                  />
                </div>

                <div>
                  <label className="text-lg font-semibold">
                    Withdrawal Amount ($)
                  </label>
                  <input
                    type="number"
                    value={withdrawalAmount}
                    readOnly
                    className="w-full p-4 border-2 rounded-lg bg-base-100 cursor-not-allowed mt-2"
                  />
                </div>

                <div>
                  <label className="text-lg font-semibold">
                    Select Payment System
                  </label>
                  <select
                    value={paymentSystem}
                    onChange={(e) => setPaymentSystem(e.target.value)}
                    className="w-full p-4 border-2 rounded-lg mt-2"
                  >
                    <option value="Bkash">Bkash</option>
                    <option value="Rocket">Rocket</option>
                    <option value="Nagad">Nagad</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-lg font-semibold">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full p-4 border-2 rounded-lg mt-2"
                    placeholder="Enter account number"
                  />
                </div>

                {!canWithdraw ? (
                  <p className="text-red-500 text-center text-lg">
                    Insufficient coin (Minimum 200 coins required)
                  </p>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className={clsx(
                      "w-full p-3 border-2 border-blue-500 text-blue-600 rounded-lg hover:border-blue-600 hover:text-blue-700 flex items-center justify-center gap-2",
                      submitting && "opacity-50 cursor-not-allowed"
                    )}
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
    </Container>
  );
};

export default Withdrawals;
