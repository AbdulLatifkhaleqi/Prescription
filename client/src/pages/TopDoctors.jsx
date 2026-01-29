import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Contexts/AppContext";

function TopDoctors() {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();
  return (
    <div id="topdoctor" className="flex  flex-col gap-2 items-center">
      <h1 className="font-semibold text-2xl">Top Doctors To Book</h1>
      <p className="pb-3">Simple browse through our list of trusted doctors.</p>
      <div className="w-full flex-wrap items-center justify-center max-sm:gap-6  gap-3 flex">
        {doctors.slice(0, 10).map((doctor) => (
          <div
            className="w-50 max-sm:w-[85%] max-sm:h-fit h-70 cursor-pointer rounded-md border border-gray-200 shadow-md"
            key={doctor._id}
            onClick={() => navigate(`/appointment/${doctor._id}`)}
          >
            <img
              className="w-full"
              src={`http://localhost:4000${doctor.image}`}
              alt={doctor.speciality}
            />
            <div className="flex max-sm:text-xl px-3 flex-col pb-3.5">
              <div className="flex gap-2 items-center">
                <p className="w-2 h-2 bg-green-700 rounded-full"></p>
                <p className="text-green-500">Available</p>
              </div>
              <p className="font-semibold">{doctor.name}</p>
              <p className="text-gray-800">{doctor.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => navigate("/doctor")}
        className="text-gray-900 text-xl mt-5 px-7 py-1 cursor-pointer bg-gray-300 rounded-3xl"
      >
        more
      </button>
    </div>
  );
}

export default TopDoctors;
