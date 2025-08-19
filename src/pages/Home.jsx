import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/animate.css";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      {/* Ayushi Hero Section */}
      <section className="min-h-[60vh] flex flex-col items-center justify-center bg-black text-white pt-16 pb-10">
        <img
          src="/gudiya.jpg"
          alt="Ayushi"
          className="w-40 h-40 object-cover rounded-full shadow-lg mb-4 border-4 border-green-400 animate__animated animate__fadeInDown"
        />
        <h1
          className="text-4xl font-bold mb-2 text-green-400 animate__animated animate__fadeInUp animate__delay-1s cursor-pointer hover:underline hover:text-green-300 transition"
          onClick={() => navigate("/about")}
          title="Go to About Page"
        >
          Ayushi
        </h1>
        <p className="text-lg text-gray-300 max-w-xl text-center animate__animated animate__fadeInUp animate__delay-2s">
          Hi, I'm Ayushi — a passionate developer and designer. I create modern,
          beautiful, and functional web experiences. Welcome to my portfolio!
        </p>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-6 bg-black">
        <h2 className="text-3xl font-bold text-center mb-10 text-green-400 animate__animated animate__fadeIn">
          My Projects
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project Cards */}
          {[
            {
              title: "Beauty .pnj",
              img: "/beauty.png",
              desc: "A stunning beauty and salon booking platform with modern UI and seamless appointment scheduling.",
              link: "https://beauty-pnj-demo.com",
            },
            {
              title: "UI Kit Library",
              img: "/ui kit.jpg",
              desc: "Reusable UI components and design system for fast prototyping.",
              link: "https://your-uikit-link.com",
            },
            {
              title: "Business Landing Page",
              img: "/mpkup.jpg",
              desc: "A responsive landing page for a startup, featuring branding and lead capture.",
              link: "https://your-landingpage-link.com",
            },
            {
              title: "Doctor Appointment App",
              img: "/doctor apopointment.jpg",
              desc: "A modern platform for booking doctor appointments online, managing schedules, and receiving reminders.",
              link: "https://doctor-app-demo.com",
            },
            {
              title: "Food App",
              img: "/food.jpg",
              desc: "A food delivery and restaurant discovery app with real-time order tracking and reviews.",
              link: "https://foodie-app-demo.com",
            },
            {
              title: "Real Estate Platform",
              img: "/real estate.jpg",
              desc: "A platform to buy, sell, and rent properties with advanced search and virtual tours.",
              link: "https://realestate-demo.com",
            },
          ].map((project, idx) => (
            <div
              key={project.title}
              className={`bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col animate__animated animate__fadeInUp animate__delay-${idx + 1}s`}
            >
              <img
                src={project.img}
                alt={project.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 flex-1">{project.desc}</p>
                <a
                  href={project.link}
                  className="inline-block mt-auto bg-green-500 text-black px-4 py-2 rounded font-semibold hover:bg-green-600 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
