import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../Contexts/AppContext";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function MyAppointment() {
  const { token } = useContext(AppContext);

  const [appoint, setAppoint] = useState([]);

  const navigate = useNavigate();

  async function getAppointments() {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/api/appoint/getAppoint",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setAppoint(data.appoints);
      } else {
        toast.error("Can't get your appointments.");
      }
    } catch (err) {
      console.log(err);
      toast.error("Occured some error");
    }
  }

  useEffect(() => {
    if (token) {
      getAppointments();
    }
  }, [token]);

  async function cancelAppointment(id) {
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/appoint/cancelAppoint",
        {
          appointId: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        toast.success("Canceled Successfylly appointment.");
        navigate("/");
      } else {
        toast.error("Can't cancel appointment.");
      }
    } catch (err) {
      console.log(err);
      toast.error("Occured some error");
    }
  }

  if (appoint.length === 0) {
    return (
      <div className="flex items-start  h-[320px] py-3 w-full font-semibold text-2xl">
        <h1> You don't have already any appointments.</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col mb-4 gap-5">
      <h1 className="text-xl font-semibold">My Appointment</h1>
      <div className="w-full flex-col  gap-3 flex">
        {appoint.map((apoin) => (
          <div
            key={apoin._id}
            className="flex items-center justify-between border-b-1 border-gray-200 rounded-sm py-2"
          >
            <div className=" text-xl gap-2 flex" key={apoin._id}>
              <div className="bg-gray-100 rounded-sm">
                <img
                  className="w-[160px] h-[190px] rounded-sm shadow-sm"
                  src={`http://localhost:4000${apoin.doctorData.image}`}
                  alt={apoin.doctorData.speciality}
                />
              </div>
              <div className="flex gap-0.5 px-3 flex-col pb-3.5">
                <p className="font-semibold">{apoin.doctorData.name}</p>
                <p className="text-gray-800">{apoin.doctorData.speciality}</p>
                <h1 className="font-semibold">Address</h1>
                <p>{apoin.doctorData.address["line1"]}</p>
                <p>{apoin.doctorData.address["line2"]}</p>
                <h1 className="font-semibold">
                  Date & Time :{" "}
                  <span className="text-gray-700 text-sm">
                    {apoin.slotDate} | {apoin.slotTime}
                  </span>
                </h1>
              </div>
            </div>
            <div className="flex flex-col  gap-2">
              {apoin.cancelled ? (
                <button className="px-4 py-1 border-2 border-gray-300 text-red-600 rounded-sm ">
                  Appointment Cancelled
                </button>
              ) : (
                <>
                  <button className="px-3 py-1 rounded-sm border-1 cursor-pointer border-gray-300">
                    Pay Online
                  </button>
                  <button
                    onClick={() => cancelAppointment(apoin._id)}
                    className="px-3 py-1 rounded-sm border-1 hover:text-white bg-blue-100 hover:bg-red-800 cursor-pointer border-gray-300"
                  >
                    Cancel appointment
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyAppointment;
