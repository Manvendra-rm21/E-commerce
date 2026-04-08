import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Checkout = () => {

  const location = useLocation();
  const cart = location.state?.cart || [];
  const navigate = useNavigate();

  // ✅ Calculate totals
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = totalPrice > 1000 ? 0 : 50;
  const gst = Math.round(totalPrice * 0.05);
  const finalTotal = totalPrice + deliveryFee + gst;

  // ✅ Expected Delivery (3-5 days)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 4);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">Checkout 💳</h1>

      {/* 🧾 Order Summary */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-6">

        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm mb-2">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}

        <div className="border-t mt-3 pt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="flex justify-between">
            <span>GST (5%)</span>
            <span>₹{gst}</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery</span>
            <span>
              {deliveryFee === 0 ? "Free 🎉" : `₹${deliveryFee}`}
            </span>
          </div>
        </div>

        <div className="border-t mt-3 pt-3 flex justify-between font-bold text-lg">
          <span>Total</span>
          <span className="text-green-600">₹{finalTotal}</span>
        </div>

      </div>

      {/* 🚚 Delivery Info */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-2">Delivery Details</h2>

        <p className="text-gray-600 text-sm">
          Expected Delivery:
        </p>

        <p className="font-semibold text-green-600">
          {deliveryDate.toDateString()} 📦
        </p>
      </div>

      {/* 💳 Place Order Button */}
      <button onClick={() => navigate("/placeorder")} className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-semibold">
        Place Order ✅
      </button>

    </div>
  );
};

export default Checkout;