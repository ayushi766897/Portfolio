import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Team() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const members = [
    {
      name: "ayushi",
      role: "Developer",
      color: "bg-pink-500",
      img: "gudiya.jpg",
    },
    {
      name: "sarthak bhatnagar",
      role: "Developer",
      color: "bg-green-500",
      img: "sarthak.jpg",
    },
    {
      name: "mohit",
      role: "Developer",
      color: "bg-green-500",
      img: "mohit bhai.jpg",
    },
    {
      name: "shivam bhatnagar",
      role: "Marketing",
      color: "bg-yellow-500 text-black",
      img: "bhaiya.jpg",
    },
    {
      name: "Ranjna",
      role: "Designer",
      color: "bg-pink-500",
      img: "ranjna di.jpg",
    },
    {
      name: "vineet",
      role: "Marketer",
      color: "bg-yellow-400 text-black",
      img: "https://i.ibb.co/6XbXg4b/woman.jpg",
    },
    {
      name: "somesh bhatnagar",
      role: "Developer",
      color: "bg-green-500",
      img: "somesh bhai.jpg",
    },
    {
      name: "neha di",
      role: "Marketing",
      color: "bg-yellow-500 text-black",
      img: "https://i.ibb.co/6XbXg4b/woman.jpg",
    },
    {
      name: "kavya",
      role: "Artist",
      color: "bg-purple-500",
      img: "https://i.ibb.co/6XbXg4b/woman.jpg",
    },
  ];

  return (
    <section id="team" className="py-20 bg-[#121212] text-center">
      <h2 className="text-3xl font-bold mb-10 text-white" data-aos="fade-up">
        Our Team
      </h2>
      <div className="grid md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {members.map((member, index) => (
          <div
            key={index}
            className="bg-[#1e1e1e] p-6 rounded-lg shadow-md"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
            <span
              className={`inline-block text-sm font-medium px-3 py-1 rounded-full ${member.color}`}
            >
              {member.role}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;
