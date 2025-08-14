import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import Button from "../ui/Button";
import { useAddPaymentMutation } from "../../store/payment/paymentApi";
import { toast } from "react-toastify";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CheckOutProps {
  onClose: () => void;
  studentFeeId: string; 
}

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  rowData: any; 
}

const CheckoutForm: React.FC<CheckOutProps> = ({ onClose, studentFeeId }) => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const stripe = useStripe();
  const elements = useElements();
  const [payment] = useAddPaymentMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setLoading(true);

    const { error, token } = await stripe.createToken(card);
    if (error) {
      setErrorMessage(error.message || "Payment error");
      setLoading(false);
      return;
    }

    try {
      const res = await payment({
        token: token.id,
        studentFeeId,
      }).unwrap();

      if (res.status === 200) {
        toast.success(res?.message || "Payment successful!");
        onClose();
      } else {
        toast.error("Payment failed. Please try again.");
      }
    } catch (err) {
      console.error("Payment API error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-1/4"
      >
        <h2 className="text-lg font-bold mb-4">Payment Details</h2>
        <CardElement
          className="border p-3 rounded-md mb-4"
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#32325d",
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
    </div>
  );
};

const PaymentModal: React.FC<PaymentModalProps> = ({ open, onClose, rowData }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] backdrop-blur flex items-center justify-center">
      <Elements stripe={stripePromise}>
  
        <CheckoutForm
          onClose={onClose}
          studentFeeId={rowData?.id || rowData} 
        />
      </Elements>
    </div>
  );
};

export default PaymentModal;
