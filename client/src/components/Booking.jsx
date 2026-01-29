import axios from "axios";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AppContext } from "../Contexts/AppContext";
import { useNavigate } from "react-router-dom";

export default function Booking({ docId }) {
  const navigate = useNavigate();
  const { token } = useContext(AppContext);
  const times = ["10:00", "10:30", "11:00", "11:30", "12:00", "1:30"];

  const days = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const bookHandler = async () => {
    if (!token) {
      toast.error("Before login can't appoint doctor");
      return;
    }
    if (!selectedDay || !selectedTime) {
      toast.error("You don't select any data and time");
      return;
    }

    let day = selectedDay.getDate();
    const year = selectedDay.getFullYear();
    let month = selectedDay.getMonth() + 1;
    const time = selectedTime;

    day = day < 10 ? `0${day}` : day;
    month = month < 10 ? `0${month}` : month;

    let date = `${month}-${day}-${year}`;

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/appoint/appointment",
        {
          docId,
          date,
          time,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        toast.success("Successfully apoint doctor.");
        navigate("/my-appointment");
      } else {
        toast.error("Occured some error in success");
      }
    } catch (err) {
      console.log(err);
      toast.error("Occured some error");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xl font-semibold text-black">Booking slots</h3>

      <div className="flex gap-2">
        {days.map((day, i) => (
          <button
            key={i}
            onClick={() => setSelectedDay(day)}
            className={`${
              selectedDay?.toDateString() === day.toDateString()
                ? "bg-blue-800 text-white"
                : "bg-blue-100"
            }  px-6 py-2 rounded-3xl flex flex-col text-xl text-black cursor-pointer`}
          >
            {day.toLocaleDateString("en-US", {
              weekday: "short",
              day: "numeric",
            })}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        {times.map((time) => (
          <button
            key={time}
            onClick={() => setSelectedTime(time)}
            className={`px-4 py-2 cursor-pointer text-xl text-black rounded-3xl ${selectedTime === time ? "bg-blue-800 text-white" : "bg-blue-100"}`}
          >
            {time}
          </button>
        ))}
      </div>

      <br />

      <button
        onClick={bookHandler}
        className="w-fit px-4 font-semibold py-3 text-xl text-white bg-blue-800 hover:bg-blue-900 cursor-pointer rounded-3xl"
      >
        Book an appointment
      </button>
    </div>
  );
}
