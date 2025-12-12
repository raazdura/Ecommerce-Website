import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import moment from "moment";
import displayINRCurrency from "../../helpers/displayCurrency";

const AllOrder = () => {
  const [data, setData] = useState([]);

  const fetchOrderDetails = async () => {
    const response = await fetch(SummaryApi.allOrder.url, {
      method: SummaryApi.allOrder.method,
      credentials: "include",
    });

    const responseData = await response.json();

    setData(responseData.data);
  };
  console.log("order list", data);

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  return (
    <div>
      <div className="bg-white py-2 px-4 flex justify-between items-center">
        <h2 className="font-bold text-lg">All Orders</h2>
      </div>
      <div className="h-[calc(100vh-190px)] overflow-y-scroll ">
        {!data[0] && <p>No Order availabe</p>}

        <div className="w-full">
          {data.map((item, index) => {
            return (
              <div key={item.userId + index} className="p-2 ">
                <p className="font-medium text-lg">
                  {moment(item.createdAt).format("LL")}
                </p>

                <table className="w-full table-auto border-2 border-gray-400">
                  <tr className="border-b-2 border-gray-300">
                    <th>Product Details</th>
                    <th>Customer Name</th>
                    <th>Payment Details</th>
                    <th>Status</th>
                  </tr>
                  <tr className="border-b-2 border-gray-300">
                    <td>
                      {item?.products.map((product, index) => {
                        return (
                          <div
                            key={product.productId + index}
                            className="flex gap-3"
                          >
                            <img
                              src={product?.productImage[0]}
                              className="w-20 h-20 p-2"
                            />
                            <div className="w-full">
                              <div className="font-medium text-ellipsis line-clamp-2">
                                Quantity: {product.productName}
                              </div>
                              <div className="flex justify-between js gap-5 mt-1">
                                <div className=" text-red-500">
                                  {displayINRCurrency(product.price)}
                                </div>
                                <p className="text-center">
                                  Quantity: {product.quantity}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </td>
                    <td>
                      <h1 className="text-center">{item.userDetails.name}</h1>
                    </td>
                    <td>
                      <p className=" ml-1">
                        <span className="font-semibold">PM : </span>{" "}
                        {item.paymentDetails.payment_method_type[0]}
                      </p>
                      <p className=" ml-1">
                        <span className="font-semibold">PS : </span>{" "}
                        {item.paymentDetails.payment_status}
                      </p>
                    </td>
                    <td>
                      <lo>
                        <li>Approve order</li>
                        <li>On the way..</li>
                        <li>Delivered</li>
                      </lo>
                    </td>
                  </tr>

                  <div className="font-semibold text-center lg:text-lg w-full">
                    Total Amount : Rs. {item.totalAmount}
                  </div>
                </table>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AllOrder;
