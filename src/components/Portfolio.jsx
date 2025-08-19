import React from "react";

function Portfolio() {
  const projects = [
    { img: "mpkup.jpg", title: "Creative Mockup" },
    { img: "showcase.jpg", title: "Clean UI Kit" },
    { img: "ui kit.jpg", title: "Photo Showcase" },
  ];

  return (
    <section id="portfolio" className="py-20 bg-black text-center">
      <h2 className="text-3xl font-bold mb-10 text-white">My Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-6 px-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="rounded overflow-hidden shadow-lg bg-[#1a1a1a]">
            <img src={project.img} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;