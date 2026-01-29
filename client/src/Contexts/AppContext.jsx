import { createContext, useEffect, useState } from "react";
import { specialityData } from "../assets/assets_frontend/assets";
import axios from "axios";

export const AppContext = createContext();

function AppContextProvider({ children }) {
  const [doctors, setDoctors] = useState([]);

  const [imgPro, setImgPro] = useState();
  const [token, setToken] = useState(
    localStorage.getItem("uToken") ? localStorage.getItem("uToken") : "",
  );

  useEffect(() => {
    async function getDoctors() {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/doctor/doctors",
        );
        if (data.success) {
          setDoctors(data.doctors);
        }
      } catch (err) {
        console.log(err);
      }
    }

    getDoctors();
  }, [setDoctors]);

  const value = {
    doctors,
    token,
    imgPro,
    setImgPro,
    setToken,
    specialities: specialityData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export default AppContextProvider;
