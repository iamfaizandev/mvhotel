import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PayWithUPI = () => {
  const [paymentStatus, setPaymentStatus] = useState(null);
  const navigate = useNavigate();
  const handlePayment = () => {
    setPaymentStatus("Processing...");

    // Simulate a delay like real payment
    setTimeout(() => {
      setPaymentStatus("Payment Successful ✅");
      navigate("/booknow");
    }, 2000);
  };

  return (
    <div className="p-4 border rounded-md shadow-md text-center">
      <h2 className="text-xl font-bold">Pay with UPI</h2>
      <p>
        UPI ID: <b>dummyupi@upi</b>
      </p>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md mt-3"
        onClick={handlePayment}
      >
        Pay Now
      </button>
      {paymentStatus && <p className="mt-3">{paymentStatus}</p>}
    </div>
  );
};

export default PayWithUPI;
