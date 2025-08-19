import React from "react";
import "../assets/animate.css";

const services = [
  {
    title: "Portfolio Website Development",
    icon: "💻",
    color: "from-green-400 to-blue-500",
    description:
      "Custom, responsive, and modern portfolio websites to showcase your work and skills.",
    features: [
      "Personal & business portfolios",
      "Fast and SEO-friendly",
      "Easy content management",
    ],
  },
  {
    title: "UI/UX Design",
    icon: "🎨",
    color: "from-pink-400 to-purple-500",
    description:
      "Beautiful, user-centric designs for web and mobile. We focus on usability and aesthetics.",
    features: [
      "Wireframes & prototypes",
      "User research & testing",
      "Design systems & branding",
    ],
  },
  {
    title: "Branding & Digital Strategy",
    icon: "🚀",
    color: "from-yellow-400 to-orange-500",
    description:
      "Build your brand identity and grow your digital presence with our expert strategies.",
    features: [
      "Logo & brand design",
      "Social media strategy",
      "Content & marketing guidance",
    ],
  },
  {
    title: "Web Consulting",
    icon: "🧑‍💼",
    color: "from-cyan-400 to-blue-600",
    description:
      "Get expert advice on web technologies, performance, and best practices for your project.",
    features: [
      "Tech stack selection",
      "Performance audits",
      "Accessibility reviews",
    ],
  },
  {
    title: "Full Stack Development",
    icon: "🛠️",
    color: "from-green-500 to-gray-800",
    description:
      "Complete solutions using React, Node.js, Express, MongoDB, MySQL, and TypeScript.",
    features: [
      "REST APIs & backend logic",
      "Database design (SQL & NoSQL)",
      "TypeScript for scalable code",
    ],
  },
  {
    title: "E-Commerce Solutions",
    icon: "🛒",
    color: "from-purple-500 to-pink-500",
    description:
      "Custom online stores with secure payments, inventory management, and a seamless shopping experience.",
    features: [
      "Shopify, WooCommerce, or custom builds",
      "Payment gateway integration",
      "Product & order management",
    ],
  },
];

function Services() {
  return (
    <div className="max-w-7xl mx-auto p-8 mt-10">
      <h2 className="text-5xl font-extrabold mb-12 text-center text-green-400 animate__animated animate__fadeInDown transition-all duration-700 ease-in-out">
        Our Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, idx) => (
          <div
            key={service.title}
            className={`relative bg-gradient-to-br ${service.color} p-1 rounded-2xl shadow-2xl animate__animated animate__fadeInUp transition-transform duration-500 ease-in-out transform hover:scale-105`}
            style={{ animationDelay: `${idx * 0.15 + 0.2}s` }}
          >
            <div className="bg-[#18181b] rounded-2xl h-full p-8 flex flex-col items-center">
              <div className="text-6xl mb-4 drop-shadow-lg transition-transform duration-500 ease-in-out hover:scale-110">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white text-center">
                {service.title}
              </h3>
              <p className="text-gray-200 mb-4 text-center">
                {service.description}
              </p>
              <ul className="list-disc list-inside text-green-200 text-left w-full max-w-xs mx-auto mb-4 space-y-1">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <span className="absolute top-4 right-6 text-2xl opacity-10 transition-opacity duration-700 ease-in-out">
                {service.icon}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 text-center animate__animated animate__fadeInUp transition-all duration-700 ease-in-out" style={{ animationDelay: '1s' }}>
        <h3 className="text-3xl font-bold text-green-300 mb-2">
          Why Choose Us?
        </h3>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          We combine creativity, technology, and strategy to deliver digital
          solutions that are not just beautiful, but also fast, secure, and
          scalable. Whether you need a stunning portfolio, a robust backend, or a
          complete brand identity, we have the skills and passion to make it
          happen.
        </p>
      </div>
    </div>
  );
}

export default Services;
