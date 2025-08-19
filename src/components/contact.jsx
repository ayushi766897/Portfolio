import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! (Email functionality coming soon)");
  };

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-20">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-[#1e1e1e] p-8 rounded-lg shadow-lg"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-green-400">
          Contact Me
        </h2>
        <div className="mb-4">
          <label className="block mb-2">Your Name</label>
          <input
            type="text"
            name="from_name"
            value={formData.from_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-black border border-gray-600 rounded-md text-white"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Your Email</label>
          <input
            type="email"
            name="from_email"
            value={formData.from_email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-black border border-gray-600 rounded-md text-white"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-2 bg-black border border-gray-600 rounded-md text-white"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full mt-2 bg-green-500 text-black py-2 rounded-md font-semibold hover:bg-green-600 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
