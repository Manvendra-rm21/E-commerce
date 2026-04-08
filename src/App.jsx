// import React from "react";
// import UpperNav from "./components/UpperNav";
// import Navbar from "./components/Navbar";
// import HeroSection from "./components/HeroSection";
// import { Routes, Route } from "react-router-dom";

// import Contact from "./pages/Contact";
// import Shop from "./pages/Shop";
// import Blog from "./pages/Blog";
// import Pages from "./pages/Pages";
// import HomePage from "./pages/HomePage";
// import ProfilePage from "./pages/ProfilePage";
// import Cart from "./pages/Cart";
// import Men from "./pages/Men";
// import Women from "./pages/Women";
// import Child from "./pages/Child";

// const App = () => {
//   return (
//     <div>
//       <UpperNav />
//       <Navbar />

//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <HomePage />
//             </>
//           }
//         />
//         <Route path="/shop" element={<Shop />}>
//     <Route path="men" element={<Men/>} />
//     <Route path="women" element={<Women />} />
//     <Route path="child" element={<Child />} />
//   </Route>
//         <Route path="/blog" element={<Blog />} />
//         <Route path="/pages" element={<Pages />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/profile" element={<ProfilePage />} />
//         <Route path="/cart" element={<Cart />} />
//       </Routes>
//     </div>
//   );
// };

// export default App;

import React, { useState } from "react";
import UpperNav from "./components/UpperNav";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import { Routes, Route } from "react-router-dom";

import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import Blog from "./pages/Blog";
import Pages from "./pages/Pages";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import Cart from "./pages/Cart";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Child from "./pages/Child";
import Checkout from "./pages/Checkout";
import PlaceOrder from "./pages/PlaceOrder";

const App = () => {

  // ✅ GLOBAL CART STATE
  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // ✅ INCREASE
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ✅ DECREASE
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <div>

      <UpperNav />

      {/* 🔥 PASS CART TO NAVBAR */}
      <Navbar cart={cart} />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <HomePage />
            </>
          }
        />

        {/* 🔥 SHOP ROUTES */}
        <Route path="/shop" element={<Shop />}>

          <Route
            path="men"
            element={
              <Men
                cart={cart}
                addToCart={addToCart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
              />
            }
          />

          <Route
            path="women"
            element={
              <Women
                cart={cart}
                addToCart={addToCart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
              />
            }
          />

          <Route
            path="child"
            element={
              <Child
                cart={cart}
                addToCart={addToCart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
              />
            }
          />

        </Route>

        <Route path="/blog" element={<Blog />} />
        <Route path="/pages" element={<Pages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/Checkout" element={<Checkout/>}/>
        <Route path="/PlaceOrder" element={<PlaceOrder/>}/>

        {/* 🔥 CART PAGE */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          }
        />

      </Routes>
    </div>
  );
};

export default App;
