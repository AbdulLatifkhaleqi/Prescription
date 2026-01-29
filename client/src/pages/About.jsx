import React from "react";
import { assets } from "../assets/assets_frontend/assets";

function About() {
  return (
    <div className="w-full flex-col py-3.5 flex gap-8 ">
      <h1 className="uppercase text-center w-full items-center justify-center text-2xl font-semibold">
        About us
      </h1>
      <div className="flex max-md:flex-col gap-3">
        <img
          className="w-[30%] max-sm:w-[90%] max-md:w-[40%] shadow-sm rounded-xl"
          src={assets.about_image}
          alt="about image"
        />
        <div className="flex  text-[16px]   px-3  flex-col gap-4">
          <p>
            Welcome To Prescripto. Your Trusted Partner In Managing Your
            Healthcare Needs Conveniently And Efficiently. At Prescripto, We
            Understand The Challenges Individuals Face When It Comes To
            Scheduling Doctor Appointments And Managing Their Health Records.
          </p>
          <p>
            Prescripto Is Committed To Excellence In Healthcare Technology. We
            Continuously Strive To Enhance Our Platform, Integrating The Latest
            Advancements To Improve User Experience And Deliver Superior
            Service. Whether You're Booking Your First Appointment Or Managing
            Ongoing Care, Prescripto Is Here To Support You Every Step Of The
            Way.
          </p>
          <p className="text-xl font-medium">Our Vision</p>
          <p>
            Our Vision At Prescripto Is To Create A Seamless Healthcare
            Experience For Every User. We Aim To Bridge The Gap Between Patients
            And Healthcare Providers, Making It Easier For You To Access The
            Care You Need, When You Need It
          </p>
        </div>
      </div>
      <div className="w-full flex flex-col gap-5">
        <h1 className="text-xl font-medium">WHY CHOOSE US</h1>
        <div className="w-full max-md:flex-wrap flex gap-5 items-center justify-between">
          <div className="px-8 border-1 flex flex-col gap-2 border-gray-300 shadow-sm rounded-sm py-6">
            <h1 className="text-[16px] font-[600]">EFFICIENCY:</h1>
            <p className="text-sm">
              Streamlined Appointment Scheduling That Fits Into Your Busy
              Lifestyle.
            </p>
          </div>
          <div className="px-8 border-1 flex flex-col gap-2 border-gray-300 shadow-sm rounded-sm py-6">
            <h1 className="text-[16px] font-[600]">CONVENIENCE:</h1>
            <p className="text-sm">
              Access To A Network Of Trusted Healthcare Professionals In Your
              Area
            </p>
          </div>
          <div className="px-8 border-1 flex flex-col gap-2 border-gray-300 shadow-sm rounded-sm py-6">
            <h1 className="text-[16px] font-[600]">PERSONALIZATION:</h1>
            <p className="text-sm">
              Tailored Recommendations And Reminders To Help You Stay On Top Of
              Your Health
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
