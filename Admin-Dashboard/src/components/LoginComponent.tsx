// *********************
// Role of the component: Login component that is displayed on the login page
// Name of the component: LoginComponent.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <LoginComponent />
// Input parameters: no input parameters
// Output: Login component that contains input fields for email and password, and buttons for login with Google and GitHub
// *********************

import { InputWithLabel, SimpleInput } from "../components";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { useContext, useState } from "react";
import SummaryApi from "../common";
import Context from "../context";


const LoginComponent = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { fetchUserDetails } = useContext(Context)

  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData((preve) => {
      return {
        ...preve,
        [name]: value,
      };
    });
  };

  const handleSubmit = async () => {
    const dataResponse = await fetch(SummaryApi.signIn.url, {
      method: SummaryApi.signIn.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const dataApi = await dataResponse.json();
    console.log("data login", dataApi);

    if (dataApi.success) {
      fetchUserDetails();
      navigate("/");
    }
  };

  return (
    <div className="w-[500px] dark:bg-gray-900 bg-white flex flex-col justify-between items-center py-10 max-sm:w-[400px] max-[420px]:w-[320px] max-sm:h-[750px]">
      <div className="flex flex-col items-center gap-10">
        <h2 className="text-2xl dark:text-whiteSecondary text-blackPrimary font-medium max-sm:text-xl">
          Login
        </h2>

        <div className="w-full flex flex-col gap-5">
          <InputWithLabel label="Email">
            <SimpleInput
              type="email"
              name="email"
              placeholder="Enter a email..."
              value={data.email}
              onChange={handleOnChange}
            />
          </InputWithLabel>

          <InputWithLabel label="Password">
            <SimpleInput
              type="password"
              name="password"
              placeholder="Enter a password..."
              value={data.password}
              onChange={handleOnChange}
            />
          </InputWithLabel>
        </div>
        <p className="dark:text-gray-400 text-gray-700 text-base dark:hover:text-gray-300 hover:text-gray-600 cursor-pointer transition-colors max-sm:text-sm">
          Forgot password?
        </p>
        <button
          onClick={handleSubmit}
          type="button"
          className={`dark:bg-whiteSecondary w-full py-2 text-lg dark:hover:bg-white hover:bg-gray-800 bg-blackPrimary duration-200 flex items-center justify-center gap-x-2`}
        >
          <span className="dark:text-blackPrimary text-whiteSecondary font-semibold">
            Login now
          </span>
        </button>
        <p className="dark:text-gray-400 text-gray-700 text-base cursor-pointer transition-colors flex gap-1 items-center max-sm:text-sm">
          Not registered yet?{" "}
          <Link
            to="/register"
            className="dark:text-whiteSecondary text-blackPrimary hover:text-black flex gap-1 items-center dark:hover:text-white max-sm:text-sm hover:underline"
          >
            Register <FaArrowRight className="mt-[2px]" />
          </Link>
        </p>
      </div>
    </div>
  );
};
export default LoginComponent;
