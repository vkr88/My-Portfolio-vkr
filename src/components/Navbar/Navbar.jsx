import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { IoCloseSharp } from "react-icons/io5";
import { AiOutlineBars } from "react-icons/ai";
import myphoto from '../image/myphoto.jpg';

const Navbar = () => {
  const [show, setShow] = useState(false);

 
  return (
    <div className=''>
      <div className='h-20 flex  shadow-black-700 shadow-lg fixed z-100 w-full bg-slate-300'>
        <div className='flex w-1/2 ml-4 md:ml-30'>
          <img src={myphoto} alt='' className='border border-blue-500 rounded-full w-20 h-20 bg-amber-500' />
          <div className='ml-4 pb-5'>
            <p className='text-4xl font-bold mt-2'>Vikas<span className='text-blue-500'>h</span></p>
            <p className='md:font-bold md:text-lg'>Web Developer</p>
          </div>
        </div>
        <div className='hidden md:flex w-1/2 mb-5 mt-3'>
          <ul className='flex justify-center items-center space-x-10 w-full font-bold text-xl'>
            <li className="cursor-pointer h-10 w-20 hover:text-blue-600 hover:scale-109 duration-500">
              <Link to="Home" smooth={true} duration={500}>Home</Link>
            </li>

            <li className="cursor-pointer h-10 w-20 hover:text-blue-600 hover:scale-109 duration-500">
              <Link to="PortFolio" smooth={true} duration={500}>Portfolio</Link>
            </li>
            <li className="cursor-pointer h-10 w-20 hover:text-blue-600 hover:scale-109 duration-500">
              <Link to="Experiance" smooth={true} duration={500}>Experience</Link>
            </li>
            <li className="cursor-pointer h-10 w-20 hover:text-blue-600 hover:scale-109 duration-500">
              <Link to="About" smooth={true} duration={500}>About</Link>
            </li>
            <li className="cursor-pointer h-10 w-20 hover:text-blue-600 hover:scale-109 duration-500">
              <Link to="contact" smooth={true} duration={500}>Contact</Link>
            </li>
          </ul>
        </div>


        <div onClick={() => setShow(!show)} className='text-4xl md:hidden ml-30 mt-3'>
          {show ? <IoCloseSharp /> : <AiOutlineBars />}
        </div>
      </div>

      {show && (
        <div className='md:hidden z-10 ml-50 w-40 fixed'>
          <ul className='bg-blue-400 font-bold flex flex-col pl-5 mt-6 pt-20 h-100 rounded-bl-lg'>
            <li className="text-black h-12 w-20">
              <Link onClick={() => { setShow(false); }} to='Home' smooth={true}>Home</Link>
            </li>

            <li className="text-black h-12 w-20">
              <Link onClick={() => setShow(false)} to='PortFolio' smooth={true}>Portfolio</Link>
            </li>
            <li className="text-black h-12 w-20">
              <Link onClick={() => setShow(false)} to='Experiance' smooth={true}>Experience</Link>
            </li>
            <li className="text-black h-12 w-20">
              <Link onClick={() => setShow(false)} to='About' smooth={true}>About</Link>
            </li>
            <li className="text-black h-12 w-20">
              <Link onClick={() => setShow(false)} to='contact' smooth={true}>Contact</Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
