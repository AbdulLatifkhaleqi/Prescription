import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../Contexts/AppContext";
import { useNavigate, useParams } from "react-router-dom";

function Doctors() {
  const { speciality } = useParams();

  const { doctors, specialities } = useContext(AppContext);

  const [filterDoctors, setFilterDoctors] = useState([]);

  const navigate = useNavigate();

  const applyFilter = () => {
    if (speciality) {
      setFilterDoctors(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoctors(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  if (filterDoctors.length === 0 && doctors.length == 0) {
    return (
      <p className="text-2xl py- h-56 text-black font-semibold">
        No doctor found here.
      </p>
    );
  }

  return (
    <div className="w-full  flex py-4 flex-col gap-4">
      <h1 className="text-xl">Browse through the doctors specialist.</h1>
      <div className="w-full max-sm:flex-col flex gap-7">
        <div className="flex w-fit  max-sm:w-full flex-col gap-4 ">
          {specialities.map((val) => (
            <p
              onClick={() => {
                speciality === val.speciality
                  ? navigate("/doctor")
                  : navigate(`/doctor/${val.speciality}`);
              }}
              className={`py-1 ${
                val.speciality === speciality ? "bg-gray-300" : ""
              } hover:bg-gray-200 rounded-md px-5 w-[180px] cursor-pointer border-1 border-gray-400 `}
            >
              {val.speciality}
            </p>
          ))}
        </div>
        <div className="w-full items-start flex-wrap max-sm:justify-center max-md:justify-center  justify-start  gap-4 flex">
          {filterDoctors.length !== 0 ? (
            filterDoctors.map((doctor) => (
              <div
                className="w-50 max-sm:w-[85%] max-md:w-64 max-md:h-fit h-72 max-sm:text-xl max-sm:h-fit cursor-pointer rounded-md border border-gray-200 shadow-md"
                key={doctor._id}
                onClick={() => navigate(`/appointment/${doctor._id}`)}
              >
                <img
                  className="w-full"
                  src={`http://localhost:4000${doctor.image}`}
                  alt={doctor.speciality}
                />
                <div className="flex px-3 flex-col pt-2 pb-4">
                  <div className="flex gap-2 items-center">
                    <p className="w-2 h-2 bg-green-700 rounded-full"></p>
                    <p className="text-green-500">Available</p>
                  </div>
                  <p className="font-semibold">{doctor.name}</p>
                  <p className="text-gray-800  pb-2">{doctor.speciality}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-2xl font-semibold text-black">
              No dcotors found here
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Doctors;
