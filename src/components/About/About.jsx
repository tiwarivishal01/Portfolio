import React from "react";
import ReactTypingEffect from "react-typing-effect";

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-0"
    >
      <div className="flex flex-col justify-center items-center">
        {/* Left Side - Full Width */}
        <div className="w-full max-w-4xl text-center md:text-left">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>

          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Vishal Tiwari
          </h2>

          {/* Skills Heading */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={["MERN Fullstack Developer","Frontend Developer","Backend Developer","Java Fullstack Developer","Salesforce Developer"]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>

          {/* About */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I am a dedicated and detail-oriented MERN Stack Developer with a
            strong passion for building efficient, scalable, and user-centric
            web applications. My expertise lies in leveraging MongoDB,
            Express.js, React.js, and Node.js to develop full-stack solutions
            that deliver exceptional performance and seamless user experiences.
          </p>

          {/* Button */}
          <a
            href="https://drive.google.com/file/d/1t2iseoPyRYU1g4ar020WvDCppfplomvL/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
