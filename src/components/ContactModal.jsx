import React from "react";

function ContactModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-[#1e1e1e] p-6 rounded-lg w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-white text-2xl"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold text-white mb-4">Contact Me</h2>
        <form
          action="https://formspree.io/f/mzblyvgg"
          method="POST"
          className="space-y-3"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded bg-black text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded bg-black text-white"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded bg-black text-white"
          ></textarea>
          <button
            type="submit"
            className="bg-green-500 text-black px-5 py-2 rounded-full font-medium hover:bg-green-600"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactModal;
