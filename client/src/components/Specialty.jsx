import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppContext } from "../Contexts/AppContext";

function Specialty() {
  const { specialities } = useContext(AppContext);

  return (
    <div className="w-full flex   flex-col gap-5 items-center justify-center">
      <h1 className="font-semibold text-2xl">Find by Speciality</h1>
      <div className="flex flex-col max-sm:items-start text-gray-700 items-center justify-center">
        <p>Simply browse through our extensive listof trusted doctors.</p>
        <p> schedule your appointment hassle-free.</p>
      </div>
      <div className="flex items-center flex-wrap flex-row justify-center gap-6">
        {specialities.map((val, i) => (
          <div
            className="flex items-center flex-col justify-center gap-2"
            key={i}
          >
            <NavLink to={`/doctor/${val.speciality}`}>
              <img className="h-18" src={val.image} alt={val.speciality} />
            </NavLink>
            <p className="text-[12px]">{val.speciality}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Specialty;
