import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets_frontend/assets";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../Contexts/AppContext";

function Navbar() {
  const [showmenu, setShowMenu] = useState(false);
  const { token, setToken, imgPro, setImgPro } = useContext(AppContext);
  const navigate = useNavigate();

  function logout() {
    navigate("/login");
    setToken("");
    setImgPro("");
    localStorage.removeItem("uToken");
  }

  const MenuIcons = () => {
    return (
      <div
        onClick={() => setShowMenu((el) => !el)}
        className="w-[28px] hidden max-sm:flex  items-center justify-center cursor-pointer h-[28px]"
      >
        {showmenu ? (
          <img src={assets.cross_icon} alt="cross icon" />
        ) : (
          <img
            className="h-[20px] w-[20px]"
            src={assets.menu_icon}
            alt="menu icon"
          />
        )}
      </div>
    );
  };

  return (
    <div className="w-full flex  relative py-3 max-sm:py-2 border-b border-b-gray-500  items-center justify-between">
      <img
        onClick={() => navigate("/")}
        className="h-7 max-md:h-6 cursor-pointer"
        src={assets.logo}
        alt="logo"
      />
      <ul className="  flex max-sm:hidden items-center text-[20px]  max-md:text-[18px] list-none  justify-center gap-5">
        <NavLink className="capitalize font-semibold" to="/">
          <li>home</li>
        </NavLink>
        <NavLink className="capitalize font-semibold" to="/doctor">
          <li>all doctors</li>
        </NavLink>
        <NavLink className="capitalize font-semibold" to="/about">
          <li>about</li>
        </NavLink>
        <NavLink className="capitalize font-semibold" to="/contact">
          <li>contact</li>
        </NavLink>
      </ul>
      <div className="flex items-center justify-center gap-3">
        {token ? (
          <div className="group relative flex flex-col">
            <div className="flex gap-2 items-center">
              {imgPro ? (
                <img
                  className="w-8 h-8 rounded-full cursor-pointer "
                  src={`http://localhost:4000${imgPro}`}
                  alt="profile"
                />
              ) : (
                <p className="text-xl cursor-pointer font-semibold">Profile</p>
              )}
              <img
                className="w-3 h-3 cursor-pointer"
                src={assets.dropdown_icon}
                alt=""
              />
            </div>

            <div className="hidden w-[10rem] group-hover:flex  bg-white right-0 absolute mt-7 rounded-sm  shadow-sm px-5 py-2 flex-col gap-2">
              <NavLink to="/my-profile">My Profile</NavLink>
              <NavLink to="/my-appointment">My Appointment</NavLink>
              <button onClick={logout} className="cursor-pointer">
                Log Out
              </button>
            </div>
          </div>
        ) : (
          <NavLink to="/login">
            <button className="btn">Create Account</button>
          </NavLink>
        )}
        <MenuIcons />
      </div>
      {showmenu && (
        <ul className=" hidden flex-col  bg-white top-12 w-full absolute h-screen  max-sm:flex items-center text-[24px] list-none  justify-center gap-5">
          <NavLink
            onClick={() => setShowMenu(false)}
            className="capitalize font-semibold"
            to="/"
          >
            <li>home</li>
          </NavLink>
          <NavLink
            onClick={() => setShowMenu(false)}
            className="capitalize font-semibold"
            to="/doctor"
          >
            <li>all doctors</li>
          </NavLink>
          <NavLink
            onClick={() => setShowMenu(false)}
            className="capitalize font-semibold"
            to="/about"
          >
            <li>about</li>
          </NavLink>
          <NavLink
            onClick={() => setShowMenu(false)}
            className="capitalize font-semibold"
            to="/contact"
          >
            <li>contact</li>
          </NavLink>
        </ul>
      )}
    </div>
  );
}

export default Navbar;
