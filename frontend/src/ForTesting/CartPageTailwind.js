import { useContext, useEffect, useState } from "react";
import SummaryApi from "../common";
import Context from "../context";
import PaymentMethodSelection from "../components/PaymentMethodSelection";
import ShippingAddress from "../components/ShippingAddress";
import { loadStripe } from "@stripe/stripe-js";
import { v4 as uuidv4 } from "uuid";
import CryptoJS from "crypto-js";
import displayNPRCurrency from "../helpers/displayCurrency";

const CartPageTailwind = () => {
  const [data, setData] = useState([]);
  const context = useContext(Context);
  const [loading, setLoading] = useState(false);
  const [paymentMethodType, setPaymentMedthodType] = useState("e-sewa");

  const fetchData = async () => {
    const response = await fetch(SummaryApi.addToCartProductView.url, {
      method: SummaryApi.addToCartProductView.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
    });

    const responseData = await response.json();

    if (responseData.success) {
      setData(responseData.data);
    }
  };
  console.log(data);

  const increaseQty = async (id, qty) => {
    const response = await fetch(SummaryApi.updateCartProduct.url, {
      method: SummaryApi.updateCartProduct.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        _id: id,
        quantity: qty + 1,
      }),
    });

    const responseData = await response.json();

    if (responseData.success) {
      fetchData();
    }
  };

  const decraseQty = async (id, qty) => {
    if (qty >= 2) {
      const response = await fetch(SummaryApi.updateCartProduct.url, {
        method: SummaryApi.updateCartProduct.method,
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          _id: id,
          quantity: qty - 1,
        }),
      });

      const responseData = await response.json();

      if (responseData.success) {
        fetchData();
      }
    }
  };

  // --- Utility Functions ---
  const handleSelectAll = async (e) => {
    const isChecked = e.target.checked;
    // console.log("Checked:", isChecked);

    const response = await fetch(SummaryApi.updateIsSelected.url, {
      method: SummaryApi.updateCartProduct.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        _id: "0",
        all: true,
        isSelected: isChecked,
      }),
    });

    const responseData = await response.json();

    // console.log(responseData);

    if (responseData.success) {
      fetchData();
    }
  };

  const handleSelectSingle = async (e, productId) => {
    const isChecked = e.target.checked;
    // console.log("Checked:", isChecked, "Product ID:", productId);

    const response = await fetch(SummaryApi.updateIsSelected.url, {
      method: SummaryApi.updateCartProduct.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        _id: productId,
        all: false,
        isSelected: isChecked,
      }),
    });

    const responseData = await response.json();
    // console.log(responseData);

    if (responseData.success) {
      fetchData();
    }
  };

  const handleDeleteItem = async (id, all) => {
    console.log(id, all);

    const response = await fetch(SummaryApi.deleteCartProduct.url, {
      method: SummaryApi.deleteCartProduct.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        _id: id,
        all: all, // <-- use the function argument
      }),
    });

    const responseData = await response.json();
    console.log(responseData);

    if (responseData.success) {
      fetchData();
      context.fetchUserAddToCart();
    }
  };

  const calculateSubtotal = () => {
    return data.reduce((sum, item) => {
      return item.isSelected
        ? sum + item.productId?.sellingPrice * item.quantity
        : sum;
    }, 0);
  };

  const calculateSelectedItems = () => {
    return data.reduce((sum, item) => {
      return item.isSelected ? sum + item.quantity : sum;
    }, 0);
  };

  const handlePayment = async () => {
    const selectedItems = data.filter((item) => item.isSelected === true);
    console.log("order-items", selectedItems);

    let response, responseData;

    if (paymentMethodType === "stripe") {
      const stripePromise = await loadStripe(
        process.env.REACT_APP_STRIPE_PUBLIC_KEY
      );

      response = await fetch(SummaryApi.payment.url, {
        method: SummaryApi.payment.method,
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          cartItems: data.filter((item) => item.isSelected === true),
        }),
      });

      responseData = await response.json();

      if (responseData?.id) {
        stripePromise.redirectToCheckout({ sessionId: responseData.id });
      }
    } else {
      response = await fetch(SummaryApi.payment.url, {
        method: SummaryApi.payment.method,
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          cartItems: data,
        }),
      });
      responseData = await response.json();
    }

    // console.log("payment response", responseData);
  };

  // --- Calculations ---
  const selectedItemsCount = calculateSelectedItems();
  const subtotal = calculateSubtotal();
  const totalPrice = subtotal; // Assuming no shipping fee or discount for now
  // console.log("totalPrice: " + totalPrice);

  // eSewa
  // generate signature function and formdata
  const generateSignature = (
    total_amount,
    transaction_uuid,
    product_code,
    secret
  ) => {
    // console.log(total_amount, transaction_uuid, product_code);
    const hashString = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    const hash = CryptoJS.HmacSHA256(hashString, secret);
    const hashedSignature = CryptoJS.enc.Base64.stringify(hash);
    return hashedSignature;
  };

  const [formData, setformData] = useState({
    amount: `${totalPrice}`,
    tax_amount: "0",
    total_amount: `${totalPrice}`,
    transaction_uuid: uuidv4(),
    product_service_charge: "0",
    product_delivery_charge: "0",
    product_code: "EPAYTEST",
    success_url: `${process.env.REACT_APP_BACKEND_URL}/api/verify-esewa`,
    failure_url: "http://localhost:3000/cancel",
    signed_field_names: "total_amount,transaction_uuid,product_code",
    signature: "",
    secret: "8gBm/:&EnhH.1/q",
  });
  // console.log(formData);

  useEffect(() => {
    setLoading(true);
    fetchData();
    setLoading(false);

    const { transaction_uuid, product_code, secret } = formData;
    const hashedSignature = generateSignature(
      `${totalPrice}`,
      transaction_uuid,
      product_code,
      secret
    );

    setformData((prev) => ({
      ...prev,
      amount: `${totalPrice}`,
      total_amount: `${totalPrice}`,
      signature: hashedSignature,
    }));
  }, [totalPrice]);

  // --- Components/Layout ---
  const CartItem = ({ item }) => (
    <div className="flex items-center py-4 border-b border-gray-200">
      <input
        type="checkbox"
        className="form-checkbox h-5 w-5 text-purple-600 rounded mr-4"
        checked={item.isSelected}
        onChange={(e) => handleSelectSingle(e, item._id)}
      />
      <img
        src={item.productId?.productImage[0]}
        alt={item.productId?.productName}
        className="w-20 h-20 object-contain mr-4 border border-gray-100 p-1"
      />

      {/* Color */}
      <div className="flex-grow">
        <div className="text-sm font-semibold text-gray-800">
          {item.productId?.productName}
        </div>
        {/* <div className="text-xs text-gray-500 mt-1">
          Casio, Watch Strap Color: {item.color}
        </div>
        {item.discountEnds && (
          <div className="text-xs text-pink-600 mt-1">
            Ends at {item.discountEnds}
          </div>
        )}
        {item.itemsLeft && (
          <div className="text-xs text-red-500 mt-1">
            {item.itemsLeft} item(s) left
          </div>
        )} */}
      </div>

      {/* Price & Actions */}
      <div className="flex flex-col items-end w-32 mr-6">
        <div className="text-base font-bold text-gray-800">
          Rs. {item.productId?.sellingPrice.toLocaleString()}
        </div>
        {item.originalPrice && (
          <div className="text-xs text-gray-400 line-through">
            Rs. {item.productId?.sellingPrice.toLocaleString()}
          </div>
        )}
        <div className="flex space-x-2 mt-2">
          {/* <button className="text-xl text-gray-500 hover:text-red-500">
            ♡
          </button> */}
          <button
            onClick={() => handleDeleteItem(item._id, false)}
            className="text-lg text-gray-500 hover:text-gray-700"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600">Qty:</span>
        <div className="flex border border-gray-300 rounded overflow-hidden">
          <button
            onClick={() => decraseQty(item._id, item.quantity)}
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700 disabled:opacity-50"
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="w-10 h-8 flex items-center justify-center text-sm border-l border-r border-gray-300">
            {item.quantity}
          </span>
          <button
            onClick={() => increaseQty(item._id, item.quantity)}
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex justify-center sm:p-6 bg-gray-100 ">
      <div className="md:flex w-full md:max-w-7xl space-x-6">
        {/* Cart Items Section */}
        <div className="flex-grow bg-white px-6 py-4 rounded-lg shadow-md">
          {/* Shippirng Address */}
          <ShippingAddress />
          <div className="flex justify-between items-center pb-4 my-4 border-b border-gray-200">
            <label className="flex items-center text-sm font-bold text-gray-700 uppercase">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-purple-600 rounded mr-2"
                checked={selectedItemsCount === data.length && data.length > 0}
                onChange={(e) => handleSelectAll(e)}
              />{" "}
              SELECT ALL ({selectedItemsCount} ITEM(S))
            </label>
            <button
              onClick={() => handleDeleteItem(0, true)}
              className="text-sm text-gray-500 hover:text-gray-700 font-semibold"
            >
              DELETE
            </button>
          </div>

          {/* Cart List */}
          <div className="mt-4">
            {data.map((item, index) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="sm:w-96 bg-white p-6 rounded-lg shadow-md sticky top-6 self-start">
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Order Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({selectedItemsCount} items)</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping Fee</span>
                <span>Rs. 0</span>
              </div>

              <div className="flex justify-between font-bold text-lg py-4 border-y border-gray-200">
                <span className="text-gray-800">Total</span>
                <span className="text-pink-600">
                  Rs. {totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Selection */}
          <PaymentMethodSelection
            selectedMethod={paymentMethodType}
            setSelectedMethod={setPaymentMedthodType}
          />

          {/* Payment Button */}
          {paymentMethodType !== "e-sewa" ? (
            <button
              onClick={handlePayment}
              className="w-full bg-orange-500 text-white py-3 mt-6 rounded-md font-bold text-base hover:bg-orange-600 transition duration-150 ease-in-out disabled:opacity-50"
            >
              PROCEED TO CHECKOUT({selectedItemsCount})
            </button>
          ) : (
            <form
              action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
              method="POST"
            >
              <input type="hidden" name="amount" value={formData.amount} />
              <input
                type="hidden"
                name="tax_amount"
                value={formData.tax_amount}
              />
              <input
                type="hidden"
                name="total_amount"
                value={formData.total_amount}
              />
              <input
                type="hidden"
                name="transaction_uuid"
                value={formData.transaction_uuid}
              />
              <input
                type="hidden"
                name="product_code"
                value={formData.product_code}
              />
              <input
                type="hidden"
                name="product_service_charge"
                value={formData.product_service_charge}
              />
              <input
                type="hidden"
                name="product_delivery_charge"
                value={formData.product_delivery_charge}
              />
              <input
                type="hidden"
                name="success_url"
                value={formData.success_url}
              />
              <input
                type="hidden"
                name="failure_url"
                value={formData.failure_url}
              />
              <input
                type="hidden"
                name="signed_field_names"
                value={formData.signed_field_names}
              />
              <input
                type="hidden"
                name="signature"
                value={formData.signature}
              />

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 mt-6 rounded-md font-bold text-base hover:bg-orange-600 transition"
              >
                PROCEED TO CHECKOUT ({selectedItemsCount})
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPageTailwind;
