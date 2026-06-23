import { Link } from "react-router-dom";
import { useState } from "react";

function Signup() {
  let [SignUpData, setSignupData] = useState({});
  let [error, setError] = useState({});

  let handlechange = (e) => {
    let { name, value } = e.target;
    setSignupData({ ...SignUpData, [name]: value });
  };

  let handleValidation = (SignUpData) => {
    let formError = {};

    if (!SignUpData.Name) {
      formError.Name = "Name is required";
    }

    else if (!SignUpData.Email) {
      formError.Email = "Email is required";
    }

    else if (!SignUpData.Password) {
      formError.Password = "Password is required";
    }

    else if (!SignUpData.ConfirmPassword) {
      formError.ConfirmPassword = "Confirm Password is required";
    }

    if (
      SignUpData.Password !== SignUpData.ConfirmPassword
    ) {
      formError.ConfirmPassword = "Passwords do not match";
    }

    setError(formError);

    if (
        SignUpData.Name &&
        SignUpData.Email &&
        SignUpData.Password &&
        SignUpData.ConfirmPassword
    ) 
    {
    console.log("API data", SignUpData);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      <div></div>

      <div className="m-auto">
        <div className="w-100 h-auto border-4 border-green-200 rounded-md shadow-md py-6">
          <h1 className="text-center font-bold text-xl">Signup Page</h1>

          <div className="w-80 m-auto mt-8">
            <div className="mb-4">
              <div className="font-bold">Full Name</div>
              <input
                className="w-full border-2 border-black rounded-md px-2 py-1"
                type="text"
                placeholder="Enter your name"
                onChange={handlechange}
                name="Name"
              />
              <p className="text-red-500 text-sm">{error.Name}</p>
            </div>

            <div className="mb-4">
              <div className="font-bold">Email</div>
              <input
                className="w-full border-2 border-black rounded-md px-2 py-1"
                type="email"
                placeholder="Enter your email"
                onChange={handlechange}
                name="Email"
              />
              <p className="text-red-500 text-sm">{error.Email}</p>
            </div>

            <div className="mb-4">
              <div className="font-bold">Password</div>
              <input
                className="w-full border-2 border-black rounded-md px-2 py-1"
                type="password"
                placeholder="Create a password"
                onChange={handlechange}
                name="Password"
              />
              <p className="text-red-500 text-sm">{error.Password}</p>
            </div>

            <div className="mb-6">
              <div className="font-bold">Confirm Password</div>
              <input
                className="w-full border-2 border-black rounded-md px-2 py-1"
                type="password"
                placeholder="Confirm your password"
                onChange={handlechange}
                name="ConfirmPassword"
              />
              <p className="text-red-500 text-sm">
                {error.ConfirmPassword}
              </p>
            </div>

            <button
              className="w-full bg-blue-500 text-white p-2 rounded"
              onClick={() => handleValidation(SignUpData)}
            >
              Sign Up
            </button>
          </div>

          <div>
            <Link
              to="/"
              className="text-blue-500 text-sm mt-4 block text-center"
            >
              Already have an account? Login
            </Link>
          </div>
        </div>
      </div>

      <div></div>
    </div>
  );
}

export default Signup;