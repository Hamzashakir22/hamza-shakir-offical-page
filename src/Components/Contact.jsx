import React from "react";
import { FaArrowAltCircleRight } from "react-icons/fa";

const Contact = () => {
  return (
    <div
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-10"
    >
      <div className="mb-12">
        <h2 className="text-7xl md:text-8xl lg:text-9xl text-blue-400 font-bold uppercase">
          CONTACT
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-10 md:gap-40 w-full max-w-6xl">
        <div className="flex flex-col gap-8 md:gap-12 md:border-r-2 md:pr-10 w-full md:w-1/2">
          <h3 className="text-3xl font-semibold border-b-2 border-blue-400 pb-2">
            Get In Touch
          </h3>
          
          <form action="#" className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="3"
              className="p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400 resize-none"
            ></textarea>
            
            <button
              type="Submit"
              className="flex items-center justify-center gap-2 mt-4 p-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-lg font-semibold transition duration-300 ease-in-out shadow-lg transform hover:scale-[1.02]"
            >
              Submit <FaArrowAltCircleRight className="text-xl" />
            </button>
          </form>
        </div>

        <div className="right w-full md:w-1/2 mt-10 md:mt-0">
          <h3 className="text-3xl font-semibold border-b-2 border-blue-400 pb-2 mb-8">
            CONTACT INFO
          </h3>
          <div className="flex flex-col gap-4 text-gray-300">
            <p className="text-xl">
              Email : <span className="text-blue-400">hamzashakirr22@gmail.com</span>
            </p>
            <p className="text-xl">
              Phone : <span className="text-blue-400">+92 325 910 9176</span>
            </p>
            <p className="text-xl">
              Location : <span className="text-blue-400">Abbottabad, Pakistan.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;