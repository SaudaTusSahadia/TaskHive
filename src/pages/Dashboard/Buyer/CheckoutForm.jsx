import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
// import { useQuery } from "@tanstack/react-query";
import React, { useContext, useState } from "react";
import { FaLock, FaCreditCard } from "react-icons/fa";
import axios from "axios";

// import { SuccessToast } from "../../utils/ToastMaker";
import { useNavigate } from "react-router";
import { AuthContext } from "../../../context/AuthContext";
import { SuccessToast } from "../../../utils/ToastShow";
import useApi from "../../../Api/useApi";

const CheckoutForm = ({ pkg }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user, coinLoader, setCoinLoader } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const { patchTheUserCoin, postThePaymentHistory } = useApi();
  console.log(pkg);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const card = elements.getElement(CardElement);
    if (!stripe || !elements || !card) return;

    setLoading(true);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      console.error("Stripe Error:", error.message);
      setLoading(false);
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/create-payment-intent",
      {
        amount: parseInt(pkg.price),
      }
    );

    const clientSecret = res?.data?.clientSecret;
    if (!clientSecret) {
      console.error("Client secret not received");
      setLoading(false);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: user?.displayName,
            email: user?.email,
          },
        },
      });

    if (paymentIntent?.status === "succeeded") {
      SuccessToast(" Payment successful!");
      patchTheUserCoin(pkg.coins, user.email);
      const paymentInfo = {
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        paymentID: paymentIntent.id,
        payment_method_types: paymentIntent.payment_method_types[0],
        payment_UserName: user.displayName,
        payment_email: user.email,
      };
      postThePaymentHistory(paymentInfo, user.email);
      setCoinLoader(!coinLoader);
    } else if (confirmError) {
      console.error("Payment failed:", confirmError.message);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-5">
      <div className="card shadow-lg bg-base-100 border border-base-300 rounded-xl">
        <div className="card-body">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <FaCreditCard className="text-primary" />
            Payment
          </h2>
          <p className="text-sm text-base-content/60 mb-4">
            Pay <strong>${pkg.price || 0}</strong> to buy {pkg.coins} coins.
            <span className="font-medium">{}</span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <CardElement
              className="border rounded-md p-4 bg-base-200 "
              options={{
                style: {
                  base: {
                    fontSize: "16px",
                    color: "var(--fallback-bc, #fff)",
                    "::placeholder": { color: "#aaa" },
                  },
                  invalid: { color: "red" },
                },
              }}
            />

            <button
              className={`btn btn-primary w-full flex items-center justify-center gap-2 ${
                loading ? "loading" : ""
              }`}
              type="submit"
              disabled={!stripe || loading}
            >
              {!loading && <FaLock />}
              {loading ? "Processing..." : `Pay $${pkg.price || ""}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
