import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../Contexts/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDoctors from "./RelatedDoctors";
import Booking from "./Booking";

function Appointment() {
  const { id } = useParams();
  const { doctors } = useContext(AppContext);

  const [doctorInfo, setDoctorInfo] = useState(null);

  useEffect(() => {
    if (doctors.length > 0) {
      setDoctorInfo(doctors.find((doc) => String(doc._id) === String(id)));
    }
  }, [doctors, id]);

  if (!doctorInfo) {
    return;
  }

  return (
    <div className="w-full max-md:flex-col items-start flex  gap-3.5">
      <div className="bg-blue-700 max-lg:w-[40%] items-center justify-center max-sm:w-[85%] rounded-md shadow-sm w-[280px]">
        <img
          className="w-full"
          src={`http://localhost:4000${doctorInfo.image}`}
          alt={doctorInfo.name}
        />
      </div>
      <div className="flex flex-col max-lg:w-fit w-full gap-[2.5rem]">
        <div className="flex flex-col border-1 rounded-md shadow-md px-3.5 py-3 border-gray-300 w-full gap-1">
          <div className="flex flex-wrap gap-1">
            <h1 className="text-2xl font-semibold">{doctorInfo.name}</h1>
            <img src={assets.verified_icon} alt="" />
          </div>
          <div className="flex flex-wrap text-[16px] items-center justify-start  gap-2">
            <p>{doctorInfo.degree}</p>-<p>{doctorInfo.speciality}</p>
            <p className=" px-4 rounded-3xl bg-gray-50 border-1 border-gray-400">
              {doctorInfo.experience}
            </p>
          </div>
          <div className="flex gap-2 ">
            <h1 className="text-xl font-extrabold">About</h1>
            <img src={assets.info_icon} alt="" />
          </div>
          <p className="w-[80%]">{doctorInfo.about}</p>
          <div className="flex font-extrabold gap-1.5">
            <p className="text-gray-900 font-extralight">Appointment fee : </p>
            <span className="font-bold">$</span>
            {doctorInfo.fees}
            <p></p>
          </div>
        </div>
        <Booking docId={id} />
        <RelatedDoctors docId={id} speciality={doctorInfo.speciality} />
      </div>
    </div>
  );
}

export default Appointment;
