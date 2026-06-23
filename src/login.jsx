import {Link} from "react-router-dom";
import { useState } from "react";
import {useNavigate } from "react-router-dom";

function Login() {

    let navigate = useNavigate();

    let [loginData, setLoginData] = useState({})
    let [error, setError] = useState({});

    let handlechange=(e)=>{
        let {name, value}=e.target;
        setLoginData({...loginData, [name]: value})
        console.log(loginData)
    };
    let handleValidation = () => {
      let formError = {};

      if (!loginData.email) {
        formError.Email = "Email is required";
      }

      else if (!loginData.password) {
        formError.Password = "Password is required";
      }

      setError(formError);

      if (loginData.email && loginData.password) {
        console.log("Login success");
        navigate("/pannel");
      }
    };


  return (
    <div className="grid grid-cols-3 gap-4">
      <div></div>

      <div className="m-auto">
        <div className="w-100 h-150 border-4 border-green-200 rounded-md shadow-md">
          <h1 className="text-center font-bold text-xl mt-4">
            Login Page
          </h1>

          <div className="w-80 m-auto mt-8">
            <div className="mb-4">
              <div className="font-bold">Email</div>
              <input
                className="w-full border-2 border-black rounded-md"
                type="email" onChange={handlechange} name="email"
              />
              <p className="text-red-500 text-sm">{error.Email}</p>
            </div>

            <div className="mb-4">
              <div className="font-bold">Password</div>
              <input
                className="w-full border-2 border-black rounded-md"
                type="password" onChange={handlechange} name="password"
              />
              <p className="text-red-500 text-sm">{error.Password}</p>
            </div>
            <button className="w-full bg-blue-500 text-white p-2 rounded"
              onClick={handleValidation}>
              login
            </button>
          </div>
          <div>
            <Link to="/signup" className="text-blue-500 text-sm mt-4 block text-center">
              Don't have an account? Sign up </Link>
          </div>
        </div>
      </div>

      <div></div>
    </div>
  );
}

export default Login;