import React, { useState } from "react";
import { MdModeEditOutline, MdDelete } from "react-icons/md";
import AdminEditProduct from "./AdminEditProduct";
import displayNPRCurrency from "../../helpers/displayCurrency";
import SummaryApi from "../../common";
import { toast } from "react-toastify";

const AdminProductCard = ({ data, fetchdata }) => {
  const [editProduct, setEditProduct] = useState(false);

  const deleteProduct = async (id) => {
    const response = await fetch(SummaryApi.deleteProduct.url, {
      method: SummaryApi.deleteProduct.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ _id: id }),
    });

    const result = await response.json(); // FIXED

    if (result.success) {
      toast.success(result.message);
      fetchdata();
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="relative bg-white h-[220px] p-2 rounded shadow">
      {/* DELETE BUTTON */}
      <div
        className="absolute right-2 w-fit text-xl p-1 text-white bg-red-400 hover:bg-red-600 rounded-full cursor-pointer"
        onClick={() => deleteProduct(data._id)}
      >
        <MdDelete />
      </div>

      <div className="h-full flex flex-col justify-between">
        {/* PRODUCT IMAGE + NAME */}
        <div className="w-full h-32">
          <img
            src={data?.productImage[0]}
            className="mx-auto object-contain h-full"
            alt="product"
          />
          <h1 className="text-ellipsis line-clamp-2">{data.productName}</h1>
        </div>

        {/* PRICE + EDIT BUTTON */}
        <div className="flex items-center">
          <p className="font-semibold">
            {displayNPRCurrency(data.sellingPrice)}
          </p>

          <div
            className="w-fit ml-auto p-2 bg-green-100 hover:bg-green-600 rounded-full hover:text-white cursor-pointer"
            onClick={() => setEditProduct(true)}
          >
            <MdModeEditOutline />
          </div>
        </div>
      </div>

      {/* EDIT PRODUCT POPUP */}
      {editProduct && (
        <AdminEditProduct
          productData={data}
          onClose={() => setEditProduct(false)}
          fetchdata={fetchdata}
        />
      )}
    </div>
  );
};

export default AdminProductCard;
