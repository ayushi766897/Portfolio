import React from "react";

function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 bg-black text-white">
      <div className="md:w-1/2 flex justify-center">
        <img
          src="/gudiya.jpg"
          alt="Profile"
          className="w-64 h-64 object-cover rounded-lg shadow-lg"
        />
      </div>
      <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0 md:pl-12">
        <h1 className="text-4xl font-bold mb-2">Hi, I am ayushi </h1>
        <p className="text-gray-400 mb-4">I create awesome portfolio websites and themes.</p>
        <button className="bg-green-500 text-black px-6 py-2 rounded-full font-medium hover:bg-green-600">
          Hire Me
        </button>
      </div>
    </section>
  );
}

export default Hero;