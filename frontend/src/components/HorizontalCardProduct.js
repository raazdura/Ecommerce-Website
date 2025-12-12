import React, { useContext, useEffect, useRef, useState } from "react";
import fetchCategoryWiseProduct from "../helpers/fetchCategoryWiseProduct";
import displayINRCurrency from "../helpers/displayCurrency";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import addToCart from "../helpers/addToCart";
import Context from "../context";

const HorizontalCardProduct = ({ category, heading }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const loadingList = new Array(13).fill(null);

  const scrollElement = useRef();
  const { fetchUserAddToCart } = useContext(Context);

  const handleAddToCart = async (e, id) => {
    await addToCart(e, id);
    fetchUserAddToCart();
  };

  const fetchData = async () => {
    setLoading(true);
    const categoryProduct = await fetchCategoryWiseProduct(category);
    setLoading(false);
    setData(categoryProduct?.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const scrollRight = () => {
    scrollElement.current.scrollLeft += 320;
  };

  const scrollLeft = () => {
    scrollElement.current.scrollLeft -= 320;
  };

  return (
    <div
      className={`container mx-auto px-4 my-10 relative ${
        data.length === 0 ? "hidden" : ""
      }`}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{heading}</h2>

      {/* Scroll Buttons */}
      <button
        className="absolute left-0 z-10 bg-white shadow-md rounded-full p-2 text-xl hidden md:flex items-center justify-center top-1/2 -translate-y-1/2 hover:bg-gray-100 transition"
        onClick={scrollLeft}
      >
        <FaAngleLeft />
      </button>

      <button
        className="absolute right-0 z-10 bg-white shadow-md rounded-full p-2 text-xl hidden md:flex items-center justify-center top-1/2 -translate-y-1/2 hover:bg-gray-100 transition"
        onClick={scrollRight}
      >
        <FaAngleRight />
      </button>

      {/* Product Scroller */}
      <div
        ref={scrollElement}
        className="flex items-center gap-6 overflow-x-scroll scrollbar-none scroll-smooth"
      >
        {/* Loading Skeleton */}
        {loading
          ? loadingList.map((_, index) => (
              <div
                key={index}
                className="min-w-[300px] h-40 bg-white rounded-lg shadow-md flex"
              >
                <div className="bg-gray-200 h-full w-32 rounded-l-lg animate-pulse"></div>
                <div className="flex-1 p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded-full animate-pulse"></div>
                  <div className="h-3 bg-gray-200 rounded-full animate-pulse w-2/3"></div>

                  <div className="flex gap-3">
                    <div className="h-4 bg-gray-200 w-20 rounded-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 w-16 rounded-full animate-pulse"></div>
                  </div>

                  <div className="h-8 bg-gray-200 rounded-full animate-pulse"></div>
                </div>
              </div>
            ))
          : data.map((product, index) => (
              <Link
                key={index}
                to={`/product/${product?._id}`}
                className="min-w-[300px] bg-white h-44 rounded-lg shadow-md hover:shadow-lg transition flex"
              >
                <div className="bg-gray-100 h-full w-32 rounded-l-lg p-2 flex items-center justify-center">
                  <img
                    src={product?.productImage[0]}
                    alt={product?.productName}
                    className="object-contain h-full hover:scale-105 transition"
                  />
                </div>

                {/* Right section */}
                <div className="flex flex-col justify-between p-4 flex-1">
                  <div>
                    <h2 className="font-semibold text-lg text-gray-800 line-clamp-1">
                      {product?.productName}
                    </h2>
                    <p className="text-sm text-gray-500 capitalize">
                      {product?.category}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-red-600 font-bold">
                      {displayINRCurrency(product?.sellingPrice)}
                    </p>
                    <p className="text-gray-400 line-through text-sm">
                      {displayINRCurrency(product?.price)}
                    </p>
                  </div>

                  <button
                    className="text-sm bg-orange-500 hover:bg-orange-600 text-white py-1 rounded-md w-full transition"
                    onClick={(e) => handleAddToCart(e, product?._id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))}
      </div>
    </div>
  );
};

export default HorizontalCardProduct;
