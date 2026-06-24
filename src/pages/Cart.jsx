import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  removeFromCartAction,
  increaseAction,
  decreaseAction,
  emptyCartAction
} from "../features/cartlist.slice";


function Cart() {


  const cart = useSelector((state) => state.cartList.value);

  const dispatch = useDispatch();



  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );



  return (

    <div className="min-h-screen bg-zinc-950 text-white p-10">


      {/* Header */}

      <div className="
        flex
        justify-between
        items-center
        mb-10
      ">


        <h1 className="
          text-4xl
          font-bold
        ">
          🛒 Səbətim
        </h1>



        <Link
          to="/"
          className="
          w-12
          h-12
          rounded-full
          bg-zinc-800
          flex
          items-center
          justify-center
          text-2xl
          hover:bg-red-500
          transition
          "
        >
          ✖
        </Link>


      </div>





      {
        cart.length === 0 ? (

          <div className="
            text-center
            text-zinc-400
            text-2xl
            mt-20
          ">
            Səbət boşdur 😔
          </div>


        ) : (


          <div>


            <div className="space-y-5">


              {
                cart.map((item)=>(


                  <div
                    key={item.id}
                    className="
                    bg-zinc-900
                    rounded-2xl
                    p-5
                    flex
                    justify-between
                    items-center
                    border
                    border-zinc-800
                    "
                  >



                    {/* Product */}

                    <div className="
                      flex
                      items-center
                      gap-5
                    ">


                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="
                        w-28
                        h-28
                        bg-white
                        rounded-xl
                        object-contain
                        "
                      />



                      <div>

                        <h2 className="
                          text-xl
                          font-bold
                        ">
                          {item.title}
                        </h2>


                        <p className="
                          text-yellow-400
                          text-lg
                          font-bold
                        ">
                          ${item.price}
                        </p>


                      </div>


                    </div>






                    {/* Actions */}

                    <div className="
                      flex
                      items-center
                      gap-4
                    ">



                      <button
                        onClick={() =>
                          dispatch(decreaseAction(item.id))
                        }
                        className="
                        bg-zinc-700
                        px-4
                        py-2
                        rounded-xl
                        "
                      >
                        -
                      </button>




                      <span className="
                        text-xl
                        font-bold
                      ">
                        {item.quantity}
                      </span>





                      <button
                        onClick={() =>
                          dispatch(increaseAction(item.id))
                        }
                        className="
                        bg-yellow-400
                        text-black
                        px-4
                        py-2
                        rounded-xl
                        "
                      >
                        +
                      </button>





                      <button
                        onClick={() =>
                          dispatch(removeFromCartAction(item.id))
                        }
                        className="
                        bg-red-500
                        px-4
                        py-2
                        rounded-xl
                        "
                      >
                        Delete
                      </button>



                    </div>



                  </div>


                ))
              }



            </div>







            {/* Total */}

            <div className="
              mt-10
              bg-zinc-900
              rounded-2xl
              p-8
              flex
              justify-between
              items-center
            ">


              <h2 className="
                text-3xl
                font-bold
              ">
                Total:
                <span className="text-yellow-400 ml-3">
                  ${total.toFixed(2)}
                </span>
              </h2>




              <button
                onClick={() =>
                  dispatch(emptyCartAction())
                }
                className="
                bg-red-600
                px-6
                py-3
                rounded-xl
                hover:bg-red-500
                "
              >
                Empty Cart
              </button>



            </div>



          </div>

        )
      }



    </div>

  );
}


export default Cart;