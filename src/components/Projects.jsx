import React from 'react';
import { motion } from 'framer-motion';

const Projects = ({ item }) => {


  return (
    <motion.div className="p-4 md:p-7  " >
      <div className="card w-60 md:w-65 bg-slate-800/80 border  border-blue-400 rounded-xl hover:shadow-lg shadow-blue-400 hover:scale-104 transition-transform duration-300">
        <figure className="flex justify-center">
          <img src={item.image} alt={item.name} className=" h-40   object-cover object-fill "
            loading="lazy" />
        </figure>
        <hr className="border-blue-400  my-3" />

        <div className="px-4 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 text-center">{item.name}</h2>
          <p className="text-gray-300 text-sm sm:text-base text-center line-clamp-3">
            {item.description}
          </p>
          <div className="mt-4 flex justify-center">
            <a href={item.projectLInk} target="_blank" rel="noopener noreferrer"
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-full text-center text-sm sm:text-base font-semibold hover:bg-blue-600 transition-colors duration-300"
            >  Open Project
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;