import React from "react";
import { assets } from "../assets/assets_frontend/assets";

function Contact() {
  return (
    <div className="w-full items-center justify-center py-5 flex-col flex gap-4">
      <h1 className="uppercase text-xl text-gray-600 font-semibold">
        Contact <span className="text-black">us</span>
      </h1>
      <div className="flex items-center max-sm:items-start max-sm:flex-col justify-center w-full gap-5">
        <img
          className="w-[24%] max-lg:w-[34%] max-md:w-[40%] max-sm:w-[85%] rounded-sm shadow-sm"
          src={assets.contact_image}
          alt="contact image"
        />
        <div className="flex justify-start flex-col text-gray-800 text-sm gap-3">
          <h1 className="text-black max-sm:text-xl text-[18px]">Our Office</h1>
          <div>
            <p>54709 Willims Station</p>
            <p>dis 13 , Herat , Afghanistan</p>
          </div>
          <div>
            <p>Phone Num : 0798616079</p>
            <p>Email : abdullatifkhaleqi@gmail.com</p>
          </div>
          <h1 className="text-black text-[18px]">Careers at PRESCRIPTO</h1>
          <p>Learn more about our teams and job opening.</p>
          <button className="px-4 text-[18px] text-black cursor-pointer py-2 w-fit rounded-sm shadow-sm border-1 border-gray-700">
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
