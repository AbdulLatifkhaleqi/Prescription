import React from "react";
import { assets } from "../assets/assets_frontend/assets";

function Hero() {
  return (
    <div className="text-white items-center max-md:flex-col justify-center bg-blue-500 rounded-xl shadow-xl max-lg:px-4  max-lg:gap-3 gap-[2.6rem] px-9 w-full  flex">
      <div className="py-6  max-sm:py-3 flex w-full flex-col max-lg:gap-3 gap-5">
        <div className="text-7xl max-2xl:text-5xl max-xl:text-4xl max-md:text-5xl max-sm:text-3xl max-lg:text-3xl flex flex-col gap-2 font-semibold">
          <h1>Book Appointment</h1>
          <h1>With Trusted Doctors</h1>
        </div>
        <div className="flex max-sm:flex-col gap-3 items-start justify-start">
          <img
            className="h-12.5"
            src={assets.group_profiles}
            alt="group pofile"
          />
          <p className="text-sm text-gray-200">
            Simply browse through our extensive listof trusted doctors. schedule
            your appointment hassle-free.
          </p>
        </div>
        <a
          href="#topdoctor"
          className="px-4 py-2 rounded-full cursor-pointer hover:bg-yellow-100 justify-center text-center flex gap-2 bg-white w-fit text-black items-start"
        >
          <button className="cursor-pointer">Book Appointment</button>
          <img
            className="text-center mt-2"
            src={assets.arrow_icon}
            alt="arrow-icon"
          />
        </a>
      </div>
      <div className="w-full h-full">
        <img className=" w-full h-full" src={assets.header_img} alt="" />
      </div>
    </div>
  );
}

export default Hero;
