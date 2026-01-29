import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { useNavigate } from "react-router-dom";

function Baner() {
  const navigate = useNavigate();
  return (
    <div className="w-full max-md:gap-6 max-md:h-fit max-md:flex-col max-lg:px-5 bg-blue-800 px-12 py-3 rounded-xl shadow-md h-[320px] flex flex-row items-center justify-between">
      <div className="text-5xl max-md:text-3xl gap-3 flex flex-col font-semibold text-white">
        <h1>Book Appointment</h1>
        <h1>With 100+ Trusted Doctors</h1>
        <button
          onClick={() => navigate("/login")}
          className="text-xl bg-white px-5 cursor-pointer  py-2 w-fit text-black rounded-3xl shadow-sm"
        >
          Create Account
        </button>
      </div>
      <div>
        <img
          className="h-[340px] max-md:h-[260px] mr-6 mb-5"
          src={assets.appointment_img}
          alt="appointment image"
        />
      </div>
    </div>
  );
}

export default Baner;
