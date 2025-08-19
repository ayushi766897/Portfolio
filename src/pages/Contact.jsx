import React from "react";

function Contact() {
  return (
    <>
      <div className="max-w-2xl mx-auto p-8 mt-10 bg-gray-900 rounded-lg shadow-lg">
        <h2 className="text-4xl font-bold mb-6 text-green-400 text-center">
          Contact Us
        </h2>
        <form className="space-y-6">
          <div>
            <label
              className="block mb-2 text-gray-300 font-medium"
              htmlFor="name"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label
              className="block mb-2 text-gray-300 font-medium"
              htmlFor="email"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label
              className="block mb-2 text-gray-300 font-medium"
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Write your message"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}

export default Contact;
