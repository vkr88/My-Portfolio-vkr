import React from 'react';
import { Element } from 'react-scroll';
import { FaYoutube, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { DiMongodb } from "react-icons/di";
import { FaReact } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { TbBrandJavascript } from "react-icons/tb";
import myphoto from './image/myphoto.jpg';
import { ReactTyped } from "react-typed";

const Home = () => {
  return (
  <Element name='Home' className='bg-gradient-to-tr from-slate-900 via-slate-700  to-black min-h-screen'>
  <div className="name w-full md:h-182 pt-30 px-6 md:px-10 flex flex-col-reverse  md:flex-row">
    <div className="w-full md:w-1/2 mt-10 md:mt-25 md:ml-20">
      <h2 className="text-2xl font-medium text-blue-400 tracking-widest slide-left" data-anim="left"> 👋 Welcome To My Portfolio
      </h2>

      <p className="text-5xl md:text-6xl font-bold mt-3 text-white slide-left " data-anim="left">
        Hello, I'm a{' '}
        <ReactTyped     className='text-cyan-400'   strings={['Programmer', 'Coder', 'MERN Developer']}    typeSpeed={90}
          backSpeed={40}  loop  />
      </p>

      <h1 className="mt-10 font-medium text-gray-300 text-justify leading-relaxed slide-left" data-anim="left">
        Hi, I’m a <span className="text-blue-400 font-semibold">BCA graduate</span> with passion for web development and programming. 
        Skilled in <span className="text-cyan-400"> C++ And DSA, HTML, CSS, JavaScript, React, and Node.js,</span>. 
        I love creating clean and user-friendly websites and always excited to learn new technologies. 
        Currently seeking an opportunity to kickstart my IT career 🚀.
      </h1>
      <div className="flex flex-col md:flex-row mt-15 font-bold text-lg gap-8">
        <div className="md:w-1/2 slide-left" data-anim="left">
          <span className='ml-5 text-cyan-400 text-2xl'>Available on</span>
          <ul className='flex space-x-6 text-3xl mt-6 text-white'>
            <li className='hover:text-blue-500 transition md:text-5xl'><a href="https://www.facebook.com/profile.php?id=100006169817486" target="_blank"><FaFacebook /></a></li>
            <li className='hover:text-blue-400 transition md:text-5xl'><a href="https://www.linkedin.com/in/vikash-kumar-gt/" target="_blank"><FaLinkedin /></a></li>
            <li className='hover:text-red-500 transition md:text-5xl'><FaYoutube /></li>
            <li className='hover:text-sky-400 transition md:text-5xl'><a href="https://t.me/vikashhappy" target="_blank"><FaTelegram /></a></li>
          </ul>
        </div>
        <div className="md:w-1/2 slide-left mb-12" data-anim="left">
          <span className='ml-5 text-cyan-400 text-2xl'>Currently working on</span>
          <ul className='flex space-x-6 text-3xl mt-6 text-white'>
            <li className='hover:text-green-400 transition md:text-5xl'><DiMongodb /></li>
            <li className='hover:text-gray-300 transition md:text-5xl'><SiExpress /></li>
            <li className='hover:text-cyan-400 transition md:text-5xl'><FaReact /></li>
            <li className='hover:text-yellow-400 transition md:text-5xl'><TbBrandJavascript /></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
      <div className="relative group">
        <img src={myphoto}  alt="profile" 
          className='rounded-full mt-10 md:h-110 md:w-110 slide-right shadow-lg shadow-cyan-500/50 border-4 border-cyan-400 group-hover:scale-105 transition-all duration-300'
          data-anim="right"/>
        <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
      </div>
    </div>
  </div>
</Element>

  );
};

export default Home;
