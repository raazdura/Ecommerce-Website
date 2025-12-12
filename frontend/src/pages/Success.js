import { useEffect, useContext } from 'react';

import Context from '../context'
import { useParams } from "react-router-dom";
import SUCCESSIMAGE from '../assest/success.gif'
import { Link } from 'react-router-dom'
const backendDomin = process.env.REACT_APP_BACKEND_URL

const Success = () => {
  const { session_id } = useParams();
  console.log("Stripe Session ID: ", session_id);

  const { fetchUserAddToCart } = useContext(Context)

  const createOrder = async () => {
  try {
    const response = await fetch(
      `${backendDomin}/api/create-stripe-Order?session_id=${session_id}`,
      {
        method: "GET",
        credentials: "include", // if you're using cookies for auth
      }
    );

    const dataResponse = await response.json();
    console.log("Order response:", dataResponse);

    if (dataResponse.success) {
      console.log("Order created:", dataResponse.order);
      fetchUserAddToCart()
    } else {
      console.error("Order creation failed:", dataResponse.message);
    }
  } catch (error) {
    console.error("Error creating order:", error);
  }
};


  useEffect(()=>{
    if (session_id !== "esewa") {
      createOrder()
    }
  },[])

  return (
    <div className='bg-slate-200 w-full max-w-md mx-auto flex justify-center items-center flex-col p-4 m-2 rounded'>
      <img
        src={SUCCESSIMAGE}
        width={150}
        height={150}
      />
      <p className='text-green-600 font-bold text-xl'>Payment Successfully</p>
      <Link to={"/order"} className='p-2 px-3 mt-5 border-2 border-green-600 rounded font-semibold text-green-600 hover:bg-green-600 hover:text-white'>See Order</Link>
    </div>
  )
}

export default Success
