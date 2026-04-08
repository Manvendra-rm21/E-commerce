import React from "react";
import { useNavigate } from "react-router-dom";

const Cart = ({ cart, increaseQty, decreaseQty }) => {

  const navigate = useNavigate();
  

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = totalPrice > 1000 ? 0 : 50;
  const gst = Math.round(totalPrice * 0.05);
  const finalTotal = totalPrice + deliveryFee + gst;

  return (
    <div className="p-4 min-h-screen flex flex-col justify-between bg-gray-50">

      <div>
        <h1 className="text-2xl font-bold mb-6">Your Cart 🛒</h1>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty</p>
        ) : (

          // 🔥 4 CARDS PER ROW
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-3"
              >

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-28 object-cover rounded-lg mb-2"
                />

                {/* Info */}
                <h2 className="text-sm font-semibold line-clamp-1">
                  {item.name}
                </h2>

                <p className="text-gray-600 text-sm">₹{item.price}</p>

                {/* Quantity */}
                <div className="flex items-center justify-between mt-2">

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-200 px-2 rounded text-sm"
                    >
                      -
                    </button>

                    <span className="text-sm">{item.quantity}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-gray-200 px-2 rounded text-sm"
                    >
                      +
                    </button>
                  </div>

                  {/* Item total */}
                  <span className="text-xs font-bold text-green-600">
                    ₹{item.price * item.quantity}
                  </span>

                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      {cart.length > 0 && (
        <div className="border-t pt-4 mt-6 bg-white p-4 rounded-xl shadow-md">

          <div className="space-y-2 mb-4 text-sm">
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

          <div className="flex justify-between items-center mb-4 border-t pt-2">
            <h2 className="text-lg font-semibold">Total</h2>
            <span className="text-xl font-bold text-green-600">
              ₹{finalTotal}
            </span>
          </div>

          <button onClick={() => navigate("/checkout", { state: { cart } })} className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-semibold">
            Proceed to Checkout 🚀
          </button>
        </div>
      )}

    </div>
  );
};

export default Cart;