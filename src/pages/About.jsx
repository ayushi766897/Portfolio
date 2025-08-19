import React, { useState } from "react";
import "../assets/animate.css";

const techInfo = {
  React: {
    title: "React",
    desc: "React is a popular JavaScript library for building fast, interactive user interfaces. It uses a component-based architecture and a virtual DOM for efficient updates.",
  },
  "Node.js": {
    title: "Node.js",
    desc: "Node.js is a runtime environment that allows you to run JavaScript on the server. It's used for building scalable backend services and APIs.",
  },
  TypeScript: {
    title: "TypeScript",
    desc: "TypeScript is a superset of JavaScript that adds static typing. It helps catch errors early and makes code more robust and maintainable.",
  },
  MongoDB: {
    title: "MongoDB",
    desc: "MongoDB is a NoSQL database that stores data in flexible, JSON-like documents. It's great for modern web apps needing scalability and speed.",
  },
  Express: {
    title: "Express.js",
    desc: "Express js is a minimal and flexible Node.js web application framework that provides a robust set of features for building APIs and web apps quickly and easily.",
  },
  "Tailwind CSS": {
    title: "Tailwind CSS",
    desc: "Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces. It lets you style your app directly in your markup with minimal CSS files.",
  },
  MySQL: {
    title: "MySQL",
    desc: "MySQL is a powerful open-source relational database management system. It's widely used for storing structured data and supports complex queries and transactions.",
  },
  JavaScript: {
    title: "JavaScript",
    desc: "JavaScript is the core language of the web, enabling interactive and dynamic content in browsers and on servers (with Node.js). It's essential for modern web development.",
  },
};

function About() {
  const [selectedTech, setSelectedTech] = useState(null);

  return (
    <div className="max-w-5xl mx-auto p-8 mt-10 bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-2xl shadow-2xl transition-all duration-500">
      <div className="flex flex-col md:flex-row items-center mb-10 gap-10">
        <img
          src="/gudiya.jpg"
          alt="Ayushi"
          className="w-48 h-48 object-cover rounded-full border-4 border-green-400 shadow-xl mb-4 md:mb-0 transition-transform duration-700 hover:scale-105"
        />
        <div>
          <h2 className="text-5xl font-extrabold mb-3 text-green-400 transition-all duration-500">
            Meet Ayushi
          </h2>
          <p className="mb-4 text-xl text-gray-200 transition-all duration-500">
            Hi, I'm <span className="font-semibold text-white">Ayushi</span> — a passionate
            full-stack developer and designer based in India. I specialize in
            building unique, high-performance web experiences that blend creativity
            with technology.
          </p>
          <div className="flex flex-wrap gap-3 mb-2">
            {Object.keys(techInfo).map((tech) => (
              <button
                key={tech}
                className={`px-4 py-1 rounded-full text-base font-bold shadow transition focus:outline-none ${
                  selectedTech === tech
                    ? "bg-green-400 text-black scale-110"
                    : {
                        React: "bg-green-500 text-black",
                        "Node.js": "bg-blue-600 text-white",
                        TypeScript: "bg-yellow-400 text-black",
                        MongoDB: "bg-green-700 text-white",
                        Express: "bg-gray-800 text-green-400",
                        "Tailwind CSS": "bg-cyan-400 text-black",
                        MySQL: "bg-blue-400 text-white",
                        JavaScript: "bg-yellow-500 text-black",
                      }[tech]
                }`}
                onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Tech Info Modal/Box */}
      {selectedTech && (
        <div className="mb-8 transition-all duration-500">
          <div className="bg-[#23272e] border-l-4 border-green-400 p-6 rounded-xl shadow-xl max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-2xl font-bold text-green-300">
                {techInfo[selectedTech].title}
              </h4>
              <button
                className="text-gray-400 hover:text-green-400 text-xl font-bold px-2"
                onClick={() => setSelectedTech(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p className="text-gray-200 text-lg">
              {techInfo[selectedTech].desc}
            </p>
          </div>
        </div>
      )}
      <div className="mb-10">
        <h3 className="text-3xl font-bold mb-2 text-green-300 transition-all duration-500">
          Experience
        </h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2 transition-all duration-500">
          <li>
            1 year building full-stack apps with{" "}
            <b>React</b>, <b>Node.js</b>, <b>Express</b>, and <b>MongoDB</b>
          </li>
          <li>
            Advanced <b>TypeScript</b> and <b>JavaScript</b> skills for
            scalable, maintainable code
          </li>
          <li>UI/UX design with <b>Tailwind CSS</b> and Figma</li>
          <li>Relational database design and queries with <b>MySQL</b></li>
          <li>REST API and backend architecture</li>
          <li>Agile teamwork, code reviews, and project leadership</li>
        </ul>
      </div>
      <div className="mb-10">
        <h3 className="text-3xl font-bold mb-2 text-green-300 transition-all duration-500">
          Training
        </h3>
        <p className="text-gray-300 transition-all duration-500">
          Proudly trained at{" "}
          <span className="text-green-400 font-bold">Nine Pages</span> — where I
          mastered modern web development, JavaScript, and full-stack project
          building with real-world mentorship.
        </p>
      </div>
      <div className="mb-10">
        <h3 className="text-3xl font-bold mb-2 text-green-300 transition-all duration-500">
          What Makes Me Unique?
        </h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2 transition-all duration-500">
          <li>Blend of creative design and strong coding</li>
          <li>Experience with both SQL (MySQL) and NoSQL (MongoDB) databases</li>
          <li>Love for learning and using the latest tech</li>
          <li>Focus on performance, accessibility, and user experience</li>
          <li>Collaborative, positive, and always ready for new challenges</li>
        </ul>
      </div>
      <div className="mb-10">
        <h3 className="text-3xl font-bold mb-2 text-green-300 transition-all duration-500">
          Career Highlights
        </h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2 transition-all duration-500">
          <li>Developed and launched 10+ full-stack web projects for clients and personal growth.</li>
          <li>Built a real estate platform, a doctor appointment app, and a food delivery site as portfolio showcases.</li>
          <li>Recognized for UI/UX excellence and clean, maintainable code in team projects.</li>
          <li>Mentored junior developers and contributed to open-source projects.</li>
        </ul>
      </div>
      <div className="mb-10">
        <h3 className="text-3xl font-bold mb-2 text-green-300 transition-all duration-500">
          Core Values
        </h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2 transition-all duration-500">
          <li>Integrity and transparency in every project.</li>
          <li>Continuous learning and self-improvement.</li>
          <li>Empathy for users and teammates.</li>
          <li>Dedication to quality, performance, and accessibility.</li>
        </ul>
      </div>
      <div className="mb-10">
        <h3 className="text-3xl font-bold mb-2 text-green-300 transition-all duration-500">
          Fun Facts
        </h3>
        <ul className="list-disc list-inside text-gray-400 space-y-1 transition-all duration-500">
          <li>I love collaborating with creative teams and startups.</li>
          <li>Coffee and music are my coding fuel.</li>
          <li>Always learning new tech and design trends!</li>
          <li>My favorite way to relax: sketching, reading, and exploring new cafes.</li>
          <li>Dream: To build products that make a real difference in people's lives.</li>
        </ul>
      </div>
      <div className="border-t border-gray-700 pt-6">
        <h3 className="text-2xl font-semibold mb-2 text-green-400 transition-all duration-500">
          Contact Me
        </h3>
        <p className="text-gray-300 mb-2">
          Let's connect and create something amazing together!
        </p>
        <ul className="text-gray-400">
          <li>
            Email:{" "}
            <a
              href="mailto:Ayushi93890@email.com"
              className="text-green-400 hover:underline"
            >
              Ayushi93890@email.com
            </a>
          </li>
          <li>
            Phone:{" "}
            <a
              href="tel:+919997391735"
              className="text-green-400 hover:underline"
            >
              +91 9997391735
            </a>
          </li>
          <li>Location: agra, India</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
