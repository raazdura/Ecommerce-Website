import React, { useState } from "react";
import cardIcon from "../assest/logo/atm-card.png";
import eSewaIcon from "../assest/logo/eSewa.png";

const PaymentMethodSelection = ({selectedMethod, setSelectedMethod}) => {
  // console.log(selectedMethod);

  const paymentMethods = [
    {
      id: "stripe",
      name: "Credit/Debit Card",
      description: "Credit/Debit Card",
      // Use the imported card image
      icon: (
        <img
          src={cardIcon}
          alt="Credit/Debit Card"
          className="w-12 h-12 object-contain"
        />
      ),
      hasDiscount: false,
    },
    {
      id: "e-sewa",
      name: "eSewa Mobile Wallet",
      description: "eSewa Mobile Wallet",
      // Use the imported eSewa image
      icon: (
        <img
          src={eSewaIcon}
          alt="eSewa Mobile Wallet"
          className="w-12 h-12 object-contain"
        />
      ),
      hasDiscount: true,
    },
    {
      id: "cod",
      name: "Cash on Delivery",
      description: "Cash on Delivery",
      // Use the imported card image for COD
      icon: (
        <img
          src={cardIcon}
          alt="Cash on Delivery"
          className="w-12 h-12 object-contain"
        />
      ),
      hasDiscount: false,
    },
  ];

  return (
    <div className="bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white rounded-lg pt-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Select Payment Method
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`relative flex flex-col items-center justify-center border rounded-lg cursor-pointer transition-all duration-200
                ${
                  selectedMethod === method.id
                    ? "border-purple-600 ring-2 ring-purple-200"
                    : "border-gray-200 hover:border-gray-300"
                }
                ${method.hasDiscount ? "pt-8" : ""}
              `}
              onClick={() => setSelectedMethod(method.id)}
            >
              <div className="">{method.icon}</div>

              <div className="text-sm font-semibold text-gray-800 text-center">
                {method.name}
              </div>
              {/* <div className="text-xs text-gray-500 text-center">
                {method.description}
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodSelection;
