import React from 'react';
import { Element } from 'react-scroll';
import { motion } from 'framer-motion';
import profilePhoto from './image/mypho.jpg';

const About = () => {

  return (
    <Element name="About" className=" py-16 px-4 md:px-10 min-h-screen flex items-center">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        <motion.div >
          <img src={profilePhoto} alt="Vikash Profile"
            className="rounded-2xl shadow-lg shadow-blue-500/30 w-72 h-72 md:w-100 md:h-130 object-cover border-4 border-blue-600"
            loading="lazy" />
        </motion.div>
        
        <motion.div >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-400 mb-4">About Me</h2>
          <p className="text-lg text-gray-300 mb-6">
            Hi 👋, I'm <span className="font-semibold text-blue-400">Vikash</span>, a passionate{' '}
            <span className="text-blue-300">MERN Stack Developer</span> who loves turning ideas into scalable and impactful web applications. I believe in writing clean code, creating smooth user experiences, and continuously learning new technologies 🚀.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-blue-300 mb-2">🎓 Education</h3>
              <ul className="list-disc list-inside text-gray-400 space-y-2">
                <li>BCA - [MAULANA MAZHARUL HAQUE ARABIC & PERSIAN UNIVERSITY] (2022 - 2025)</li>
                <li>Full Stack Web Development - (2024)</li>
                <li>JavaScript Algorithms and Data Structures - freeCodeCamp (2025)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-300 mb-2">🛠 Skills</h3>
              <ul className="list-disc list-inside text-gray-400 space-y-2">
                <li>React, Node.js, Express, MongoDB</li>
                <li>HTML, CSS, Tailwind CSS, JavaScript</li>
                <li>Git, Vercel, Docker, REST APIs</li>
              </ul>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-blue-300 mb-2">💼 Experience</h3>
            <ul className="list-disc list-inside text-gray-400 space-y-2">
              <li>
                <span className="font-medium">Freelance Web Developer</span> (2025)
                <p className="text-sm">Developed a library management system using MERN stack, deployed on Vercel.</p>
              </li>
              {/* <li>
                <span className="font-medium">Intern, Web Development</span>, [Company Name] (XXXX)
                <p className="text-sm">Built responsive frontends and optimized backend APIs.</p>
              </li> */}
            </ul>
          </div>
          <a href="/myResume1.pdf" download="Vikash_Resume.pdf"
            className="inline-block mt-6 bg-blue-500 text-white py-3 px-6 rounded-full hover:bg-blue-600 transition-colors" >
            Download My Resume
          </a>
        </motion.div>
      </div>
    </Element>
  );
};

export default About;