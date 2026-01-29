import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Doctors from "./pages/Doctors";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Appointment from "./components/Appointment";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import MyAppointment from "./pages/MyAppointment";
import MyProfile from "./pages/MyProfile";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className=" px-[10%] max-xl:px-[8%] max-sm:px-4 flex flex-col max-lg:px-[5%] gap-4 ">
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          // Define default options
          className: "",
          duration: 5000,
          removeDelay: 1000,
          style: {
            background: "#363636",
            color: "#fff",
          },

          // Default options for specific types
          success: {
            duration: 3000,
            iconTheme: {
              primary: "green",
              secondary: "black",
            },
          },
        }}
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="doctor" element={<Doctors />} />
        <Route path="my-profile" element={<MyProfile />} />
        <Route path="my-appointment" element={<MyAppointment />} />
        <Route path="doctor/:speciality" element={<Doctors />} />
        <Route path="appointment/:id" element={<Appointment />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
