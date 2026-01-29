import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../Contexts/AppContext";
import { useNavigate } from "react-router-dom";

function RelatedDoctors({ docId, speciality }) {
  const { doctors } = useContext(AppContext);

  const navigate = useNavigate();

  const [relaDoctors, setRelaDoctors] = useState([]);

  useEffect(() => {
    setRelaDoctors(
      doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId,
      ),
    );
  }, [docId, doctors]);

  if (!relaDoctors || relaDoctors.length < 0) {
    return;
  }

  return (
    <div className="w-full flex flex-col mb-5 gap-3">
      <div className="flex flex-col gap-1.5 items-center justify-center">
        <h1 className="text-xl font-semibold">Related Doctors</h1>
        <p>Simply browse through our extensive list of trusted doctors.</p>
      </div>
      <div className="w-full flex-wrap  justify-start  gap-4 flex">
        {relaDoctors.map((doctor) => (
          <div
            className="w-50 max-sm:w-[85%] max-md:h-fit h-70 cursor-pointer rounded-md border border-gray-200 shadow-md"
            key={doctor._id}
            onClick={() => {
              (navigate(`/appointment/${doctor._id}`), scrollTo(0, 0));
            }}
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
              <p className="text-gray-800 pb-2">{doctor.speciality}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RelatedDoctors;
