import React from "react";
import Html from "./image/html.png";
import Css from "./image/csss.jpg";
import Reactss from "./image/reactj.png";
import Java from "./image/javaj.png";
import javascriptd from "./image/javascript.png";
import mongodb from "./image/mongodb.jpg";
import sql from "./image/oracle.png";
import python from "./image/python.webp";
import cplus from "./image/Cplus.svg";
import { Element } from "react-scroll";

const skills = [
    { img: cplus, name: "C++ (DSA)", level: "Advanced" },
  { img: Html, name: "HTML", level: "Advanced" },
  { img: Css, name: "CSS", level: "Advanced" },
  { img: javascriptd, name: "JavaScript", level: "Intermediate" },
  { img: Reactss, name: "React", level: "Intermediate" },
  { img: python, name: "Python", level: "Intermediate" },
  { img: sql, name: "SQL", level: "Intermediate" },
  { img: mongodb, name: "MongoDB", level: "Intermediate" },

];

const Experience = () => {
  return (
    <Element name="Experiance">
      <div className="px-6 md:px-16 py-20 bg-gradient-to-br from-slate-600 via-slate-800 to-slate-500">
           <div className="text-center mb-12">
          <p className="text-4xl font-extrabold text-blue-400">Experience</p>
          <p className="text-lg text-gray-300 mt-3">
            Self-Driven Journey | Full Stack Developer
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 place-items-center">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="group relative h-60 w-60 rounded-2xl bg-slate-800/40 backdrop-blur-md border border-blue-500 shadow-md hover:shadow-blue-500/50 transition duration-300 flex flex-col items-center justify-center p-6 hover:scale-105"
            >
              <img
                src={skill.img} alt={skill.name}
                className="h-28 w-28 object-contain rounded-full border-2 border-blue-400 group-hover:scale-110 transition duration-300"
              />

              <span className="mt-4 text-lg font-semibold text-white">
                {skill.name}
              </span>

              <span className="text-sm text-gray-400">{skill.level}</span>

              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 bg-blue-500 blur-2xl transition"></div>
            </div>
          ))}
        </div>
      </div>
    </Element>
  );
};

export default Experience;
