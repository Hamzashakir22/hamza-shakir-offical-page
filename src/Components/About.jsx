import React from "react";
import image from "../assets/hamza.jpg";

const About = () => {
  return (
     <div
      id="about"
      className="flex flex-col justify-start items-center bg-black text-white py-16 px-4 sm:px-6 md:px-8"
    >
      
      <div className="mb-10 mt-5">
        <h2 className="font-bold text-center text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-blue-400">
          ABOUT
        </h2>
      </div>
    
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 justify-center items-center max-w-6xl mx-auto">
        
        <div className="w-full md:w-auto flex justify-center">
            <img 
                className="h-auto w-64 sm:w-80 md:w-96 rounded-2xl object-cover" 
                src={image} 
                alt="Hamza Shakir Profile" 
            />
        </div>

        <p className="w-full md:w-1/2 text-center md:text-left text-base sm:text-lg lg:text-xl xl:text-2xl mt-8 md:mt-0">
          Hello! I'm <span className="text-blue-500 font-bold text-xl sm:text-2xl lg:text-3xl">HAMZA SHAKIR</span>, a passionate 
          <span className="text-blue-500 font-bold"> FULL STACK DEVELOPER</span> with a
          knack for crafting seamless web experiences. With a strong foundation
          in both <span className="text-blue-500 font-bold">FRONT-END & BACKEND</span> technologies, I thrive on turning
          complex <span className="text-blue-500 font-bold">PROBLEMS</span> into elegant <span className="text-blue-500 font-bold">SOLUTIONS</span>. My journey in web development
          has equipped me with skills in <span className="text-blue-500 font-bold">HTML, CSS, JAVASCRIPT, REACT, NODE.JS </span>
          and more. I love collaborating on innovative projects that challenge
          my creativity and technical prowess. When I'm not <span className="text-blue-500 font-bold">CODING</span>, you'll find
          me exploring the latest tech trends or contributing to open-source
          communities. Let's <span className='text-blue-500 font-bold'>BUILD</span> something amazing together!
          
          <span className="block text-blue-400 mt-10 font-extrabold text-2xl sm:text-3xl lg:text-4xl">
            THANK YOU!
          </span>
        </p>
      </div>
    </div>
  );
};

export default About;