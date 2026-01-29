import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { AppContext } from "../Contexts/AppContext";
import toast from "react-hot-toast";
import { assets } from "../assets/assets_admin/assets";

function MyProfile() {
  const token = localStorage.getItem("uToken");
  const { setImgPro } = useContext(AppContext);
  const [user, setUser] = useState();

  const imgRef = useRef();
  const [image, setImage] = useState("");

  const [userData, setUserData] = useState({
    image: "",
    name: "",
    email: "",
    address: "",
    phone: "",
    gender: "",
    dob: "",
  });

  useEffect(() => {
    setUserData({
      image: user?.image || "",
      name: user?.name || "",
      email: user?.email || "",
      address: user?.address || "",
      phone: user?.phone || "",
      gender: user?.gender || "",
      dob: user?.dob || "",
    });
    setImgPro(user?.image);
  }, [user, setUserData, setImgPro]);

  useEffect(() => {
    if (!token) return;
    const getUser = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/user/getUser",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (data.success) {
          setUser(data.user);
        }
      } catch (err) {
        console.log("Error:", err.response?.data || err.message);
      }
    };
    getUser();
  }, [token]);

  async function handleEdit() {
    if (!token) return;
    try {
      const formData = new FormData();

      formData.append("name", userData.name);
      formData.append("email", userData.email);
      formData.append("address", userData.address);
      formData.append("phone", userData.phone);
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      image && formData.append("image", image);

      const { data } = await axios.put(
        "http://localhost:4000/api/user/updateUser",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (data.success) {
        setUser(data.user);
        toast.success("Edit user successfylly.");
      }
    } catch (err) {
      console.log("Error:", err.response?.data || err.message);
      toast.error("Occured soome errors");
    }
  }
  //////////////////////////////////
  ////////////////////////
  ///////////////////////////////////

  console.log(userData);

  function handlePickImage() {
    imgRef.current.click();
  }

  function handleAddPickImage(e) {
    setImage(e.target.files[0]);
  }

  const showImage = userData.image
    ? `http://localhost:4000${userData.image}`
    : assets.upload_area;

  return (
    <div className="flex items-start flex-col gap-3">
      <div className="w-[140px] h-[140px]  border-1 border-gray-200 rounded-full shadow-md cursor-pointer">
        <img
          className="w-[140px] h-[140px]   rounded-full"
          onClick={handlePickImage}
          src={image ? URL.createObjectURL(image) : showImage}
          alt="image"
        />
        <input
          type="file"
          hidden
          ref={imgRef}
          accept="image/*"
          onChange={handleAddPickImage}
        />
      </div>

      <h1 className="text-xl font-semibold">
        <input
          className="focus:outline-none text-black"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((da) => ({ ...da, name: e.target.value }))
          }
        />
      </h1>
      <p className="w-[300px] bg-gray-400 rounded-sm h-[1px]"></p>
      <p className="text-xl">Contact Information</p>
      <form>
        <div className="flex gap-4 items-center">
          <label htmlFor="email">Email id:</label>
          <input
            className="focus:outline-none text-gray-700"
            type="text"
            value={userData.email}
            onChange={(e) =>
              setUserData((da) => ({ ...da, email: e.target.value }))
            }
          />
        </div>
        <div className="flex gap-4 items-center">
          <label htmlFor="phone">Phone :</label>{" "}
          <input
            className="focus:outline-none text-gray-700"
            type="text"
            value={userData.phone}
            placeholder="078123654"
            onChange={(e) =>
              setUserData((da) => ({ ...da, phone: e.target.value }))
            }
          />
        </div>
        <div className="flex gap-4 items-center">
          <label htmlFor="address">Address :</label>
          <input
            className="focus:outline-none w-fit text-gray-700"
            type="text"
            value={userData.address}
            onChange={(e) =>
              setUserData((da) => ({ ...da, address: e.target.value }))
            }
          />
        </div>
        <p className="mt-3.5 text-xl">Basic Information</p>
        <div className="flex gap-4 items-center">
          <label htmlFor="gender">Gender :</label>
          <select
            className="focus:outline-none text-gray-700"
            value={userData.gender}
            onChange={(e) =>
              setUserData((da) => ({ ...da, gender: e.target.value }))
            }
          >
            <option value="male">Male</option>
            <option value="FeMale">FeMale</option>
          </select>
        </div>
        <div className="flex gap-4 items-center">
          <h1>Birthday : </h1>{" "}
          <input
            className="focus:outline-none text-gray-700"
            type="text"
            placeholder="DD/MM/YYYY"
            value={userData.dob}
            onChange={(e) =>
              setUserData((da) => ({ ...da, dob: e.target.value }))
            }
          />
        </div>
      </form>
      <button
        onClick={handleEdit}
        className="px-6 py-2 my-5 text-xl text-white rounded-3xl border-1 border-gray-200 bg-blue-700 cursor-pointer"
      >
        Edit
      </button>
    </div>
  );
}

export default MyProfile;
