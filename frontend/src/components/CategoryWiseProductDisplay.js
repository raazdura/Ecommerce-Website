import React, { useContext, useEffect, useState } from 'react';
import fetchCategoryWiseProduct from '../helpers/fetchCategoryWiseProduct';
import displayINRCurrency from '../helpers/displayCurrency';
import { Link } from 'react-router-dom';
import addToCart from '../helpers/addToCart';
import Context from '../context';
import scrollTop from '../helpers/scrollTop';

const CategroyWiseProductDisplay = ({ category, heading }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const loadingList = new Array(12).fill(null);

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

  return (
    <div className="container mx-auto px-4 my-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{heading}</h2>

      {/* Grid */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,300px))] gap-6 justify-center">

        {/* Loading Skeleton Cards */}
        {loading
          ? loadingList.map((_, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg overflow-hidden"
              >
                {/* Skeleton Image */}
                <div className="bg-gray-200 h-48 animate-pulse"></div>

                <div className="p-4 space-y-3">
                  <div className="w-4/5 h-4 bg-gray-200 animate-pulse rounded-full"></div>
                  <div className="w-3/5 h-3 bg-gray-200 animate-pulse rounded-full"></div>

                  <div className="flex gap-3">
                    <div className="h-4 w-20 bg-gray-200 animate-pulse rounded-full"></div>
                    <div className="h-4 w-16 bg-gray-200 animate-pulse rounded-full"></div>
                  </div>

                  <div className="h-8 w-full bg-gray-200 animate-pulse rounded-md"></div>
                </div>
              </div>
            ))

          : data.map((product) => (
              <Link
                key={product?._id}
                to={`/product/${product?._id}`}
                onClick={scrollTop}
                className="bg-white shadow-md hover:shadow-lg transition rounded-lg overflow-hidden"
              >
                {/* Image Container */}
                <div className="bg-gray-100 h-48 flex items-center justify-center p-4">
                  <img
                    src={product.productImage[0]}
                    alt={product.productName}
                    className="h-full object-contain hover:scale-105 transition"
                  />
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <h2 className="font-semibold text-lg text-gray-800 line-clamp-1">
                    {product?.productName}
                  </h2>

                  <p className="text-gray-500 capitalize text-sm">
                    {product?.category}
                  </p>

                  <div className="flex items-center gap-3">
                    <p className="text-red-600 font-bold">
                      {displayINRCurrency(product?.sellingPrice)}
                    </p>
                    <p className="text-gray-400 line-through text-sm">
                      {displayINRCurrency(product?.price)}
                    </p>
                  </div>

                  <button
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md text-sm transition"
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

export default CategroyWiseProductDisplay;