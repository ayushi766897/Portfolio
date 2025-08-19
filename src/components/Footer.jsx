import React from "react";

function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-green-400 via-black to-blue-600 text-white py-12 px-4 mt-10 shadow-2xl animate__animated animate__fadeInUp overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-400 opacity-20 rounded-full blur-2xl z-0 animate__animated animate__pulse animate__infinite"></div>
      <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-blue-600 opacity-20 rounded-full blur-2xl z-0 animate__animated animate__pulse animate__infinite animate__delay-2s"></div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-4">
          <img
            src="/gudiya.jpg"
            alt="Ayushi"
            className="w-16 h-16 rounded-full border-4 border-green-400 shadow-lg animate__animated animate__pulse animate__infinite"
          />
          <div>
            <h3 className="text-3xl font-extrabold text-green-300 drop-shadow-lg">
              Ayushi Dev
            </h3>
            <p className="text-gray-200 text-base font-semibold">
              Full Stack Developer & Designer
            </p>
          </div>
        </div>
        <div className="flex gap-6 text-3xl mt-6 md:mt-0">
          <a
            href="mailto:Ayushi93890@email.com"
            className="hover:text-green-400 transition"
            title="Email"
          >
            <i className="fa fa-envelope"></i>
          </a>
          <a
            href="https://github.com/ayushidev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition"
            title="GitHub"
          >
            <i className="fa fa-github"></i>
          </a>
          <a
            href="https://linkedin.com/in/ayushidev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition"
            title="LinkedIn"
          >
            <i className="fa fa-linkedin"></i>
          </a>
          <a
            href="https://twitter.com/ayushidev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition"
            title="Twitter"
          >
            <i className="fa fa-twitter"></i>
          </a>
          <a
            href="https://instagram.com/ayushidev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition"
            title="Instagram"
          >
            <i className="fa fa-instagram"></i>
          </a>
          <a
            href="tel:+919997391735"
            className="hover:text-green-400 transition"
            title="Phone"
          >
            <i className="fa fa-phone"></i>
          </a>
        </div>
        <div className="text-center md:text-right mt-6 md:mt-0">
          <p className="text-gray-300 text-lg font-semibold flex items-center justify-center md:justify-end gap-2">
            Made with{" "}
            <span className="text-green-400 text-2xl animate__animated animate__heartBeat animate__infinite">
              ❤
            </span>{" "}
            by{" "}
            <span className="text-green-300 font-bold">Ayushi</span>
          </p>
          <p className="text-gray-500 text-xs mt-1">
            &copy; {new Date().getFullYear()} Ayushi Dev. All rights reserved.
          </p>
        </div>
      </div>
      {/* Animated Border Glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full border-4 border-green-400 rounded-2xl opacity-10 animate-pulse"></div>
      </div>
    </footer>
  );
}

export default Footer;
