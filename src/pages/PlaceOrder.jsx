import React from "react";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">

      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full">

        {/* ✅ Success Icon */}
        <div className="text-green-600 text-6xl mb-4">
          ✅
        </div>

        {/* ✅ Heading */}
        <h1 className="text-2xl font-bold mb-2">
          Order Placed Successfully 🎉
        </h1>

        {/* ✅ Message */}
        <p className="text-gray-600 mb-6">
          Thank you for your purchase! Your order has been placed successfully.
        </p>

        {/* ✅ Extra Info */}
        <div className="bg-gray-100 p-4 rounded-lg mb-6 text-sm text-gray-700">
          <p>📦 Your order will be delivered soon</p>
          <p>💳 Payment received successfully</p>
        </div>

        {/* ✅ Buttons */}
        <div className="flex gap-3">

          <button
            onClick={() => navigate("/")}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Continue Shopping 🛍
          </button>

          <button
            onClick={() => navigate("/orders")}
            className="w-full bg-gray-200 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            View Orders 📋
          </button>

        </div>

      </div>
    </div>
  );
};

export default PlaceOrder;