import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { ShoppingCart, CheckCircle, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Container from "../../../utils/Container";
import Payment from "./Payment";
import { ErrorToast } from "../../../utils/ToastShow";

const PurchaseCoins = () => {
  const { user } = useContext(AuthContext);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const coinPackages = [
    { id: 1, coins: 10, price: 1 },
    { id: 2, coins: 150, price: 10 },
    { id: 3, coins: 500, price: 20 },
    { id: 4, coins: 1000, price: 35 },
  ];

  const handlePurchase = async () => {
    if (!selectedPackage) {
      ErrorToast("Please select a coin package.")
      return;
    }

    setShowPayment(true);
  };

  return (
    <Container>
      <div className="min-h-screen  px-4 flex items-start justify-center">
        <div className=" w-full  p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
          <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-200 mb-8 flex items-center justify-center gap-3">
            <ShoppingCart className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
            Purchase Coins
          </h2>
          <div className="space-y-6">
            {coinPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={clsx(
                  "p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer transition-all duration-200",
                  selectedPackage?.id === pkg.id
                    ? "border-indigo-500 dark:border-indigo-400"
                    : "hover:border-indigo-500 dark:hover:border-indigo-400"
                )}
                onClick={() => setSelectedPackage(pkg)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    {pkg.coins} Coins
                  </span>
                  <span className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    ${pkg.price}
                  </span>
                </div>
                {selectedPackage?.id === pkg.id && (
                  <CheckCircle className="w-6 h-6 text-indigo-500 dark:text-indigo-400 mt-2" />
                )}
              </div>
            ))}
            {showPayment ? (
              <Payment pkg={selectedPackage} />
            ) : (
              <button
                onClick={handlePurchase}
                disabled={loading || !selectedPackage}
                className={clsx(
                  "w-full flex items-center justify-center gap-2 border-2 border-blue-500 dark:border-blue-400 text-blue-500 dark:text-blue-400 py-3 rounded-lg hover:border-blue-600 dark:hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-300 transition-all duration-200",
                  (loading || !selectedPackage) &&
                    "opacity-50 cursor-not-allowed"
                )}
                aria-label="Purchase Coins"
              >
                {loading ? (
                  <>
                    <LoaderCircle className="w-6 h-6 animate-spin" />
                    Purchasing...
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-6 h-6" />
                    Purchase
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PurchaseCoins;
