import React from "react";
import {
  FaFacebook,
  FaFacebookMessenger,
  FaGithub,
  FaInstagram,
  FaPinterest,
  FaTwitter,
} from "react-icons/fa";

const HeroSection = () => {
  return (
    <div className="flex flex-col text-center pt-28 pb-10 h-screen justify-center items-center px-4 sm:px-6 md:px-8">
      <p
        className="font-extrabold text-start w-full 
        text-4xl sm:text-6xl lg:text-8xl 
        m-0 mb-4 sm:mb-6"
      >
        WEB DEVELOPER
      </p>

      <p
        className="font-extrabold text-blue-500 text-center w-full 
        text-6xl sm:text-8xl lg:text-9xl 
        mb-4 sm:mb-6"
        id="NAME"
      >
        HAMZA SHAKIR
      </p>

      <li
        className="font-bold  text-black text-end w-full 
        text-xl sm:text-3xl md:text-4xl lg:text-6xl 
        mt-0 sm:mt-2 lg:mt-4 mb-10"
        id="font-fancy"
      >
        FRONTEND & BACKEND DEVELOPER
      </li>

      <div
        className="flex flex-col justify-center gap-6 border-2 border-white 
          text-lg sm:text-xl font-extralight 
          w-full sm:w-11/12 md:w-3/4 lg:w-1/2 xl:w-1/3 
          rounded-2xl p-6 sm:p-8 bg-black"
      >
        <p className="text-white text-base sm:text-lg sm:pb-6 mb-4 sm:mb-6">
          Welcome to my official page. I'm{" "}
          <span className="text-blue-500 font-bold">HAMZA SHAKIR</span>. I'm a{" "}
          <span className="text-blue-500 font-bold">
            WEB DESIGNER & WEB DEVELOPER
          </span>
        </p>

        <div
          className="text-center flex justify-center 
          text-2xl sm:text-3xl 
          gap-4 sm:gap-6 cursor-pointer"
        >
          <a
            href="https://www.facebook.com/profile.php?id=100041809476669"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="text-white hover:text-blue-500 transition" />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100041809476669"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookMessenger className="text-white hover:text-blue-500 transition"  />
          </a>
          <a href="https://github.com/Hamzashakir22">
          <FaGithub className="text-white hover:text-blue-500 transition" />
          </a>
          <a href="https://www.instagram.com/hamza_.shakir/">
          <FaInstagram className="text-white hover:text-blue-500 transition"  />
          </a>
          <a href="https://www.pinterest.com/hamza__shakir/">
          <FaPinterest className="text-white hover:text-blue-500 transition"  />
          </a>
          <a href="https://www.twitter.com/hamza__shakir/">
          <FaTwitter className="text-white hover:text-blue-500 transition"  />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
