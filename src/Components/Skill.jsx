import React from "react";
import { FaHtml5, FaCss3, FaReact, FaPython, FaNode, FaPhp, FaGithub } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";

const Skill = () => {
  return (
    <div
      id="skills"
      className="flex flex-col justify-center items-center py-16 px-4"
    >
      
      <div className="mb-10 mt-5">
        <h2 className="font-bold text-center text-4xl sm:text-6xl lg:text-8xl text-blue-400">
          SKILLS
        </h2>
      </div>
      
      <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
        
        
        <div className="w-full sm:w-5/12 lg:w-1/5 p-4 rounded-lg border-2 border-blue-500 bg-gray-50 shadow-xl">
          <h3 className="font-bold text-blue-500 text-2xl sm:text-3xl lg:text-4xl text-center mb-2 border-b-2 border-blue-500 pb-2">
            FRONT END
          </h3>
          <ul className="text-xl m-2 text-black">
            <li className="flex items-center gap-3 py-1">
              <FaHtml5 className="text-blue-500 text-3xl" /> HTML
            </li>
            <li className="flex items-center gap-3 py-1">
              <FaCss3 className="text-blue-500 text-3xl" /> CSS
            </li>
            <li className="flex items-center gap-3 py-1">
              <IoLogoJavascript className="text-blue-500 text-3xl" /> JAVASCRIPT
            </li>
            <li className="flex items-center gap-3 py-1">
              <FaReact className="text-blue-500 text-3xl" /> REACT
            </li>
          </ul>
        </div>
        
        <div className="w-full sm:w-5/12 lg:w-1/5 p-4 rounded-lg border-2 border-blue-500 bg-gray-50 shadow-xl">
          <h3 className="font-bold text-blue-500 text-2xl sm:text-3xl lg:text-4xl text-center mb-2 border-b-2 border-blue-500 pb-2">
            BACK END
          </h3>
          <ul className="text-xl m-2 text-black">
            <li className="flex items-center gap-3 py-1">
              <FaPython className="text-blue-500 text-3xl" /> PYTHON
            </li>
            <li className="flex items-center gap-3 py-1">
              <FaNode className="text-blue-500 text-3xl" /> NODE.JS
            </li>
            <li className="flex items-center gap-3 py-1">
              <FaPhp className="text-blue-500 text-3xl" /> PHP
            </li>
          </ul>
        </div>
        
        <div className="w-full sm:w-5/12 lg:w-1/5 p-4 rounded-lg border-2 border-blue-500 bg-gray-50 shadow-xl">
          <h3 className="font-bold text-blue-500 text-2xl sm:text-3xl lg:text-4xl text-center mb-2 border-b-2 border-blue-500 pb-2">
            FRAME & LIBRARIES
          </h3>
          <ul className="text-xl m-2 text-black">
            <li className="flex items-center gap-3 py-1">
              <FaReact className="text-blue-500 text-3xl" /> REACT
            </li>
            <li className="flex items-center gap-3 py-1">
              <RiTailwindCssFill className="text-blue-500 text-3xl" /> TAILWIND CSS
            </li>
          </ul>
        </div>
        
        <div className="w-full sm:w-5/12 lg:w-1/5 p-4 rounded-lg border-2 border-blue-500 bg-gray-50 shadow-xl">
          <h3 className="font-bold text-blue-500 text-2xl sm:text-3xl lg:text-4xl text-center mb-2 border-b-2 border-blue-500 pb-2">
            TOOLS
          </h3>
          <ul className="text-xl m-2 text-black">
            <li className="flex items-center gap-3 py-1">
              <FaGithub className="text-blue-500 text-3xl" /> GIT & GITHUB
            </li>
          </ul>
        </div>
        
      </div>
    </div>
  );
};

export default Skill;