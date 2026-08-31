import { useContext } from "react";
import { AiOutlineLogout } from "react-icons/ai";
import { BiUser } from "react-icons/bi";
import { BsCashCoin } from "react-icons/bs";
import { GoBook } from "react-icons/go";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { PiGear } from "react-icons/pi";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../../Context/UserContext";

const Menu = () => {
  const { logOut } = useContext(AuthContext);
  return (
    <div className="bg-white px-10 flex flex-col justify-between text-gray-900 h-screen sticky left-0 top-0 font-sans">
      <div className="py-5">
        <Link to="/" className="flex items-center cursor-pointer">
          <span className="text-primary-blue cursor-pointer text-4xl font-bold pr-1">
            UNI
          </span>
          <span className="border-l-2 border-primary-orange pl-1">
            <span className="text-accent-blue cursor-pointer font-semibold text-lg leading-none">
              VAST
            </span>{" "}
            <br />
            <span className="text-primary-gray cursor-pointer leading-none text-base">
              University
            </span>
          </span>
        </Link>
      </div>
      <div className="">
        <ul className="grid d-side-bar gap-6 place-content-center">
          <li>
            <NavLink to="/resource" className="flex gap-3">
              <MdOutlineDashboardCustomize className="text-2xl" />
              <p className="font-semibold">Home</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/resource/info" className="flex gap-3">
              <BiUser className="text-2xl" />
              <p className="font-semibold">Staff Directory</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/resource/salary" className="flex gap-3">
              <BsCashCoin className="text-2xl" />
              <p className="font-semibold">Salary</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/resource/notice" className="flex gap-3">
              <GoBook className="text-2xl" />
              <p className="font-semibold">Notices</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/control-panel" className="flex gap-3">
              <PiGear className="text-2xl" />
              <p className="font-semibold">Control Panel</p>
            </NavLink>
          </li>
        </ul>
      </div>
      <div
        onClick={logOut}
        className="flex gap-3 mb-10 cursor-pointer hover:text-red-500"
      >
        <AiOutlineLogout className="text-2xl" />
        <p>Sign out</p>
      </div>
    </div>
  );
};

export default Menu;
