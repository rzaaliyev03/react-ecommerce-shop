import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

  const cart = useSelector((state)=>state.cartList.value);


  return (
    <nav className="
      bg-zinc-900
      text-white
      px-10
      py-5
      flex
      justify-between
      items-center
      "
    >

      {/* Logo */}
      <Link 
        to="/"
        className="
        text-2xl
        font-bold
        text-yellow-400
        "
      >
        ShopCarts 💎
      </Link>



      <div className="flex items-center gap-8">


        <Link
          to="/"
          className="hover:text-yellow-400"
        >
          Home
        </Link>



        <Link
          to="/cart"
          className="
          relative
          text-3xl
          "
        >
          🛒

          {
            cart.length > 0 &&
            <span
              className="
              absolute
              -top-3
              -right-3
              bg-red-500
              text-white
              text-xs
              w-5
              h-5
              rounded-full
              flex
              items-center
              justify-center
              "
            >
              {cart.length}
            </span>
          }

        </Link>


      </div>


    </nav>
  );
}


export default Navbar;