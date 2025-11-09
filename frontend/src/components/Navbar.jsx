import React from "react";
import { FiLogOut } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import CustomButton from "./CustomButton";
// import axios from "axios";
// import tatlogo from ".frontend/public/assets/tat_logo.png";
const Navbar = () => {
  const router = useLocation();
  const navigate = useNavigate();

  const logouthandler = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userType");
    navigate("/");
  };

  return (
    <>
    <div>
    
{/* 
      <img src={tatlogo} alt="" /> */}
    
      <div className="max-w-7xl flex justify-between items-center mx-auto">
          <img className="h-[150px] m-[20px]" src="/assets/tat_logo.png" alt="Logo" />
        <p
          className="font-semibold text-2xl flex justify-center items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <span className="mr-2">
            <RxDashboard />
          </span>{" "}
          {router.state && router.state.type} College Management System
        </p>
        <CustomButton variant="danger" onClick={logouthandler}>
          Logout
          <span className="ml-2">
            <FiLogOut />
          </span>
        </CustomButton>
      </div>
    </div>
    </>
  );
};


export default Navbar;
