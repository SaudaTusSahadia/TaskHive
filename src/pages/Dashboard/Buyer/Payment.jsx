import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckoutForm";

// const stripePromise = loadStripe("pk_test_..."); // Use your public key
const stripePromise = loadStripe("pk_test_51RpwXWJG2dvMCACtLic61hRWwYJCgexbdvFTaISzvL11WtcW1pLRXPWkWJZ02L90JomKjuftJPBFkr413wrpzETJ009suW4fvT"); // Use your public key

const Payment = ({pkg}) => {

console.log(pkg);
  return (
    <div className="bg-base-200 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">Stripe Payment Page</h1>
      <Elements stripe={stripePromise}>
        <CheckoutForm pkg={pkg}/>
      </Elements>
    </div>
  );
};

export default Payment;
