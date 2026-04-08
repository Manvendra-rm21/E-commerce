// import React from "react";
// import { ShoppingCart, User } from "lucide-react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <div className="bg-gray-50  flex h-15 justify-between p-5 items-center">
//       {/* <h1 className='text-lg cursor-pointer font-medium'>Logo</h1> */}
//       <Link to="/">
//         <h1 className="text-lg cursor-pointer font-medium">Logo</h1>
//       </Link>
//       <div className="flex gap-5">
//         <Link className="text-lg font-medium" to="/shop">
//           Shop
//         </Link>
//         <Link className="text-lg font-medium" to="/pages">
//           Pages
//         </Link>
//         <Link className="text-lg font-medium" to="/blog">
//           Blog
//         </Link>
//         <Link className="text-lg font-medium" to="/contact">
//           Contact
//         </Link>
//       </div>
//       <div className="flex gap-5">
//         <Link to="/cart">
//           <ShoppingCart size={32} />
//         </Link>
//         <Link to="/profile">
//           <User size={32} />
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React from "react";
import { ShoppingCart, User } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ cart }) => {

  // ✅ total quantity count
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="bg-gray-50 flex h-15 justify-between p-5 items-center">

      {/* Logo */}
      <Link to="/">
        <h1 className="text-lg cursor-pointer font-medium">Logo</h1>
      </Link>

      {/* Links */}
      <div className="flex gap-5">
        <Link className="text-lg font-medium" to="/shop">
          Shop
        </Link>
        <Link className="text-lg font-medium" to="/pages">
          Pages
        </Link>
        <Link className="text-lg font-medium" to="/blog">
          Blog
        </Link>
        <Link className="text-lg font-medium" to="/contact">
          Contact
        </Link>
      </div>

      {/* Icons */}
      <div className="flex gap-5 items-center">

        {/* 🔥 CART ICON WITH BADGE */}
        <Link to="/cart" className="relative">

          <ShoppingCart size={32} />

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}

        </Link>

        {/* Profile */}
        <Link to="/profile">
          <User size={32} />
        </Link>

      </div>
    </div>
  );
};

export default Navbar;
