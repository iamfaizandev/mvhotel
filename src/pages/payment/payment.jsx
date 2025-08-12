import React, { useEffect } from "react";

const Payment = ({ amount }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=USD";
    script.async = true;
    script.onload = () => {
      window.paypal
        .Buttons({
          createOrder: (data, actions) => {
            return actions.order.create({
              purchase_units: [{ amount: { value: (amount / 80).toFixed(2) } }], // Converting to USD assuming 1 USD = 80 INR
            });
          },
          onApprove: (data, actions) => {
            return actions.order.capture().then((details) => {
              alert(
                `Transaction completed by ${details.payer.name.given_name}`
              );
            });
          },
        })
        .render("#paypal-button-container");
    };
    document.body.appendChild(script);
  }, [amount]);

  return <div id="paypal-button-container"></div>;
};

export default Payment;
