import React from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <div className="w-full fixed top-0 left-0 z-50 flex justify-center items-center">
      <div
        className="
          navbar 
          bg-black 
          font-bold 
          text-white 
          p-2 
          mx-4 
          mt-5 
          rounded-xl 
          border 
          border-white 
          flex 
          justify-center 
          items-center
          w-11/12
          sm:w-3/4
          lg:w-1/3
        "
      >
        <ul className="flex justify-between items-center w-full text-center px-2 sm:px-4 md:px-6">
          <Link to="about" smooth={true} duration={700}>
            <li className="cursor-pointer transition duration-300 ease-in-out text-sm sm:text-base">
              ABOUT
            </li>
          </Link>
          <Link to="skills" smooth={true} duration={700}>
            <li className="cursor-pointer transition duration-300 ease-in-out text-sm sm:text-base">
              SKILLS
            </li>
          </Link>
          <Link to="contact" smooth={true} duration={700}>
            <li className="cursor-pointer transition duration-300 ease-in-out text-sm sm:text-base">
              CONTACT
            </li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
