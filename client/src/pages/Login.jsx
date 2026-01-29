import axios from "axios";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Contexts/AppContext";
import toast from "react-hot-toast";

function Login() {
  const { setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [loadin, setLoadin] = useState(false);

  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (isLogin) {
      try {
        setLoadin(true);
        const { data } = await axios.post(
          "http://localhost:4000/api/user/login",
          {
            email,
            password,
          },
        );

        if (data.success) {
          setLoadin(false);
          setToken(data.token);
          localStorage.setItem("uToken", data.token);
          toast.success("Login user successfylly");
          setEmail("");
          setPassword("");
          navigate("/");
        }
      } catch (err) {
        setLoadin(false);
        toast.error("Occured Some Errors");
        console.log(err);
      }
    } else {
      try {
        setLoadin(true);
        const { data } = await axios.post(
          "http://localhost:4000/api/user/signup",
          {
            name,
            email,
            password,
          },
        );

        if (data.success) {
          setLoadin(false);
          setToken(data.token);
          localStorage.setItem("uToken", data.token);
          toast.success("Created successfylly new user");
          setName("");
          setEmail("");
          setPassword("");
          navigate("/");
        }
      } catch (err) {
        console.log(err);
        setLoadin(false);
        toast.error("Occured Some Errors");
      }
    }
  }

  return (
    <div className="w-full flex items-center my-10 justify-center">
      <form
        className="px-4  w-[280px] flex flex-col gap-3 py-3 shadow-xl rounded-md"
        action=""
      >
        <h1 className="text-xl font-semibold">Create Account</h1>
        <p className="text-[16px] w-full">
          Please {isLogin ? "log in" : "sign up"} to book appointment
        </p>
        {!isLogin && (
          <div className="flex flex-col gap-1">
            <label htmlFor="name">Full Name</label>
            <input
              className="outline-none border-1 px-2 py-0.5 rounded-sm border-gray-300"
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}
        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            className="outline-none border-1 px-2 py-0.5 rounded-sm border-gray-300"
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <input
            className="outline-none border-1 px-2 py-0.5 rounded-sm border-gray-300"
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {loadin ? (
          <p className="text-gray-800 font-bold text-xl text-center ">
            Loading...
          </p>
        ) : (
          <button
            onClick={handleSubmit}
            className="w-full hover:bg-blue-900 bg-blue-800 rounded-sm text-white cursor-pointer px-4 py-1"
          >
            {isLogin ? "Login" : "  Create Account"}
          </button>
        )}
        <p className="text-[14px]">
          {isLogin ? "create a new account ? " : " Please have an account ? "}
          <span
            onClick={() => setIsLogin((el) => !el)}
            className="cursor-pointer hover:text-gray-700"
          >
            {isLogin ? " click here" : " login here"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
