import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import Button from "../ui/Button";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
interface CheckOutProps {
  onClose: () => void;
}

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  rowData: any;
}

const CheckoutForm: React.FC<CheckOutProps> = ({ onClose }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setLoading(true);

    const { error, token } = await stripe.createToken(card);
    if (error) {
      setLoading(false);
      return;
    }

    console.log("Generated_token:", token.id);
    alert(`Payment successful ID: ${token.id}`);
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg w-100 shadow-lg"
    >
      <h2 className="text-lg font-bold mb-4">Enter Payment Details</h2>

      <CardElement
        className="border p-3 rounded-md mb-4"
        options={{
          style: {
            base: {
              fontSize: "16px",
              color: "#32325d",
              "::placeholder": { color: "#a0aec0" },
            },
          },
        }}
      />

      {errorMessage && (
        <p className="text-red-500 text-sm mb-2">{errorMessage}</p>
      )}

      <div className="flex justify-end gap-2">
        <Button
          variant="secondary"
          type="button"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={!stripe || loading}>
          {loading ? "Processing..." : "Pay Now"}
        </Button>
      </div>
    </form>
  );
};

const PaymentModal: React.FC<PaymentModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] backdrop-blur-sm bg-black/30 flex items-center justify-center">
      <Elements stripe={stripePromise}>
        <CheckoutForm onClose={onClose} />
      </Elements>
    </div>
  );
};

export default PaymentModal;
