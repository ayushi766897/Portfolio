import React from "react";

function Services() {
  const services = [
    { title: "WP Design", desc: "Pixel perfect WordPress design.", icon: "💡" },
    { title: "Theme Dev", desc: "Custom themes and templates.", icon: "🧩" },
    { title: "Responsive UI", desc: "Mobile-first fluid interfaces.", icon: "📱" },
  ];

  return (
    <section className="py-20 bg-[#121212] text-center">
      <h2 className="text-3xl font-bold text-white mb-10">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#1e1e1e] p-6 rounded-lg shadow hover:shadow-xl transition border-t-4 border-green-500"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-400">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
