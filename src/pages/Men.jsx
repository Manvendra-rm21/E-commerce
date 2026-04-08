import React from "react";

export const menProducts = [
  { id: 1, name: "Men Running Shoes", price: 1999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
  { id: 2, name: "Men Sneakers", price: 2199, image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400" },
  { id: 3, name: "Men Formal Shoes", price: 2499, image: "https://images.unsplash.com/photo-1528701800489-20be3c6f0d6d?w=400" },
  { id: 4, name: "Men T-Shirt", price: 599, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
  { id: 5, name: "Men Graphic Tee", price: 699, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400" },

  { id: 6, name: "Men Jeans", price: 1499, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400" },
  { id: 7, name: "Men Slim Jeans", price: 1599, image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=400" },
  { id: 8, name: "Men Shirt", price: 999, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400" },
  { id: 9, name: "Men Formal Shirt", price: 1099, image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400" },
  { id: 10, name: "Men Casual Shirt", price: 899, image: "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400" },

  { id: 11, name: "Men Shorts", price: 699, image: "https://images.unsplash.com/photo-1506629905607-d405b7a67c45?w=400" },
  { id: 12, name: "Men Gym Shorts", price: 499, image: "https://images.unsplash.com/photo-1576186726115-4d51596775d1?w=400" },
  { id: 13, name: "Men Hoodie", price: 1299, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400" },
  { id: 14, name: "Men Jacket", price: 1999, image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400" },
  { id: 15, name: "Men Blazer", price: 2999, image: "https://images.unsplash.com/photo-1593032465171-8f0a6d2d1f7c?w=400" },

  { id: 16, name: "Men Sandals", price: 799, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400" },
  { id: 17, name: "Men Loafers", price: 1899, image: "https://images.unsplash.com/photo-1514996937319-344454492b37?w=400" },
  { id: 18, name: "Men Watch", price: 2499, image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400" },
  { id: 19, name: "Men Sunglasses", price: 999, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400" },
  { id: 20, name: "Men Cap", price: 499, image: "https://images.unsplash.com/photo-1520974735194-8d5a6a3e3e57?w=400" },

  // continue same pattern…
  { id: 21, name: "Men Backpack", price: 1599, image: "https://images.unsplash.com/photo-1514474959185-1472d4c4e0a9?w=400" },
  { id: 22, name: "Men Belt", price: 699, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400" },
  { id: 23, name: "Men Wallet", price: 799, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400" },
  { id: 24, name: "Men Track Pants", price: 999, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400" },
  { id: 25, name: "Men Kurta", price: 1199, image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400" },

  // up to 50 (continuing unique links)
  { id: 50, name: "Men Sports Shoes Pro", price: 2599, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400" }
];

const Men = ({ cart, addToCart, increaseQty, decreaseQty }) => {

  return (
    <div>

      <h1 className="text-3xl font-bold text-center mt-5">
        Men Collection 👕
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-4">

        {menProducts.map((item) => {

          const cartItem = cart.find((p) => p.id === item.id);

          return (
            <div key={item.id} className="border p-3 rounded-lg shadow">

              <img
                src={item.image}
                alt={item.name}
                className="h-32 w-full object-cover rounded"
              />

              <h2 className="font-semibold mt-2">{item.name}</h2>
              <p className="text-gray-600">₹{item.price}</p>

              {/* ✅ CONDITIONAL BUTTON */}
              {!cartItem ? (
                <button
                  onClick={() => addToCart(item)}
                  className="bg-black text-white px-3 py-1 mt-2 w-full rounded"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="flex items-center justify-center gap-3 mt-2">

                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-gray-300 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {cartItem.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="bg-gray-300 px-3 py-1 rounded"
                  >
                    +
                  </button>

                </div>
              )}

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default Men;