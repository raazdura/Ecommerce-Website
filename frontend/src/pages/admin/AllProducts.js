import React, { useEffect, useState } from "react";
import UploadProduct from "../../components/UploadProduct";
import SummaryApi from "../../common";
import AdminProductCard from "../../components/admin/AdminProductCard";
import { GrSearch } from "react-icons/gr";

const AllProducts = () => {
  const [openUploadProduct, setOpenUploadProduct] = useState(false);
  const [allProduct, setAllProduct] = useState([]);
  const [search, setSearch] = useState();

  const fetchAllProduct = async () => {
    const response = await fetch(SummaryApi.allProduct.url);
    const dataResponse = await response.json();
    // console.log("product data", dataResponse);

    setAllProduct(dataResponse?.data || []);
  };

  const handleSearch = async (e) => {
    const { value } = e.target;
    setSearch(value);

    if (value) {
      // navigate(`/admin-panel/all-products/search?q=${value}`);
      const response = await fetch(`${SummaryApi.searchProduct.url}?q=${value}`);
      const dataResponse = await response.json();
      // console.log("search data", dataResponse);

      setAllProduct(dataResponse || []);
    } else {
    fetchAllProduct();
    }
  };

  useEffect(() => {
    fetchAllProduct();
  }, []);

  return (
    <div>
      <div className="bg-white py-2 px-4 flex justify-between items-center">
        <h2 className="font-bold text-lg">All Product</h2>
        <div className="hidden lg:flex items-center w-full justify-between max-w-sm border rounded-full focus-within:shadow pl-2">
          <input
            type="text"
            placeholder="Search..."
            className="w-full outline-none pl-2"
            onChange={handleSearch}
            value={search}
          />
          <div className="text-lg min-w-[40px] h-8 flex items-center justify-center rounded-r-full text-gray-400">
            <GrSearch />
          </div>
        </div>
        <button
          className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all py-1 px-3 rounded-full "
          onClick={() => setOpenUploadProduct(true)}
        >
          Upload Product
        </button>
      </div>

      {/**all product */}
      <div className="grid grid-cols-4 gap-4 p-2 h-[calc(100vh-190px)] overflow-y-scroll scrollbar-none">
        {allProduct.map((product, index) => {
          return (
            <AdminProductCard
              data={product}
              key={index + "allProduct"}
              fetchdata={fetchAllProduct}
            />
          );
        })}
      </div>

      {/**upload prouct component */}
      {openUploadProduct && (
        <UploadProduct
          onClose={() => setOpenUploadProduct(false)}
          fetchData={fetchAllProduct}
        />
      )}
    </div>
  );
};

export default AllProducts;
