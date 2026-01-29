import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { Link, useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col my-2.5 gap-5 w-full">
      <div className="flex w-full gap-[3rem] items-start justify-between flex-wrap ">
        <div className="w-fit flex  gap-4 flex-col">
          <img
            onClick={() => {
              navigate("/"), scrollTo(0, 0);
            }}
            className="cursor-pointer w-[180px]"
            src={assets.logo}
            alt="logo image"
          />
          <p className="w-[420px] max-md:w-fit">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo
            doloremque at quas. Dolore nam sequi sunt, velit blanditiis animi!
            Corporis quibusdam voluptatem velit eos consequatur distinctio.
          </p>
        </div>
        <div className="w-fit flex items-start justify-center flex-col gap-4">
          <h1 className="text-xl">Company</h1>
          <ul className="flex flex-col">
            <p
              onClick={() => {
                navigate("/"), scrollTo(0, 0);
              }}
              className="cursor-pointer"
            >
              Home
            </p>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact ss</Link>
            <Link>Privacy Policy</Link>
          </ul>
        </div>
        <div className="w-fit flex items-start justify-start flex-col gap-4">
          <h1 className="text-xl">GET IN TOUCH</h1>
          <div className="flex flex-col gap-1 ">
            <p>0798616079</p>
            <p className="cursor-pointer">abdullatifkhaleqi</p>
          </div>
        </div>
      </div>
      <div className="flex border-t-1 border-gray-600 items-center justify-center py-2">
        <p>
          <span>&copy;</span>Copyrigth2026<span>&copy;</span> Prescription-All
          Right Reserved.
        </p>
      </div>
    </div>
  );
}

export default Footer;
