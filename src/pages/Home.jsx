import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCartAction } from "../features/cartlist.slice";


function Home() {

  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");

  const [page, setPage] = useState(1);


  const limit = 8;



  useEffect(() => {

    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));

  }, []);




  const addToCart = (product) => {

    dispatch(
      addToCartAction({
        ...product,
        quantity: 1
      })
    );

  };





  const categories = [
    "all",
    ...new Set(products.map(item => item.category))
  ];





  const filteredProducts = products.filter(item => {


    const searchText =
      item.title
      .toLowerCase()
      .includes(search.toLowerCase());



    const categoryText =
      category === "all" ||
      item.category === category;



    return searchText && categoryText;


  });






  const totalPages = Math.ceil(
    filteredProducts.length / limit
  );



  const currentProducts = filteredProducts.slice(
    (page - 1) * limit,
    page * limit
  );






  return (

    <div className="
      min-h-screen
      bg-zinc-950
      text-white
      p-10
    ">



      <h1 className="
        text-5xl
        text-center
        font-bold
        mb-10
      ">

        Milyoner kimi 
        <span className="text-yellow-400">
          xərclə 💸
        </span>

      </h1>





      {/* SEARCH */}

      <div className="
        flex
        justify-center
        mb-8
      ">


        <input

          type="text"

          value={search}

          onChange={(e)=>{

            setSearch(e.target.value);
            setPage(1);

          }}


          placeholder="🔍 Search product..."


          className="
          w-[400px]
          bg-zinc-800
          border
          border-zinc-700
          text-white
          placeholder:text-zinc-400
          p-4
          rounded-2xl
          outline-none
          focus:border-yellow-400
          "

        />


      </div>







      {/* CATEGORY */}

      <div className="
        flex
        justify-center
        gap-3
        flex-wrap
        mb-10
      ">


        {
          categories.map(cat=>(


            <button

              key={cat}

              onClick={()=>{

                setCategory(cat);
                setPage(1);

              }}


              className={`
              px-5
              py-2
              rounded-full
              font-bold

              ${
                category === cat
                ?
                "bg-yellow-400 text-black"
                :
                "bg-zinc-800 text-white"
              }

              `}

            >

              {cat}

            </button>


          ))
        }


      </div>







      {/* PRODUCTS */}


      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-8
      ">


        {
          currentProducts.map(pro=>(


            <div

              key={pro.id}

              className="
              bg-zinc-900
              rounded-3xl
              overflow-hidden
              border
              border-zinc-800
              hover:-translate-y-2
              transition
              "

            >



              <div className="
                bg-white
                h-60
              ">

                <img

                  src={pro.thumbnail}

                  alt={pro.title}

                  className="
                  w-full
                  h-full
                  object-contain
                  "

                />

              </div>






              <div className="p-5">


                <h2 className="
                  font-bold
                  text-lg
                ">

                  {pro.title}

                </h2>




                <p className="
                  text-yellow-400
                  text-2xl
                  font-bold
                  mt-3
                ">

                  ${pro.price}

                </p>





                <button

                  onClick={()=>addToCart(pro)}

                  className="
                  mt-5
                  w-full
                  bg-yellow-400
                  text-black
                  py-3
                  rounded-xl
                  font-bold
                  hover:bg-yellow-300
                  "

                >

                  🛒 Add to cart

                </button>



              </div>



            </div>


          ))
        }



      </div>







      {/* PAGINATION */}


      <div className="
        flex
        justify-center
        gap-3
        mt-10
      ">


        {
          Array.from(
            {length: totalPages},
            (_,i)=>i+1

          ).map(number=>(


            <button

              key={number}

              onClick={()=>setPage(number)}

              className={`
              px-4
              py-2
              rounded-lg

              ${
                page===number
                ?
                "bg-yellow-400 text-black"
                :
                "bg-zinc-800"
              }

              `}

            >

              {number}

            </button>


          ))
        }


      </div>



    </div>

  );
}


export default Home;