import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { ShoppingCart, CheckCircle, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PurchaseCoins = () => {
  const { user } = useContext(AuthContext);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(false);

  const coinPackages = [
    { id: 1, coins: 100, price: 10 },
    { id: 2, coins: 500, price: 45 },
    { id: 3, coins: 1000, price: 85 },
  ];

  const handlePurchase = async () => {
    if (!selectedPackage) {
      toast.error("Please select a coin package.", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_URL}/users/purchase-coins/${user.email}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: selectedPackage.coins }),
      });
      const result = await res.json();

      if (result.modifiedCount > 0) {
        toast.success(` Purchased ${selectedPackage.coins} coins successfully!`, {
          position: "top-right",
          autoClose: 3000,
        });
        setSelectedPackage(null); 
      } else {
        toast.error(" Failed to purchase coins.", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (err) {
      toast.error(" Error purchasing coins.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen  px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto p-8 border-2 border-blue-500 dark:border-blue-400 rounded-2xl shadow-2xl transform transition-all duration-300">
        <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-200 mb-8 flex items-center gap-3">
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
          <button
            onClick={handlePurchase}
            disabled={loading || !selectedPackage}
            className={clsx(
              "w-full flex items-center justify-center gap-2 border-2 border-blue-500 dark:border-blue-400 text-blue-500 dark:text-blue-400 py-3 rounded-lg hover:border-blue-600 dark:hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-300 transition-all duration-200",
              (loading || !selectedPackage) && "opacity-50 cursor-not-allowed"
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
        </div>
      </div>
      
    </div>
  );
};

export default PurchaseCoins;