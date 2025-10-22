import React from 'react'
import Projects from './Projects.jsx'
import dataall from './data.js'
import { Link, Element } from 'react-scroll';
const DataLoop = () => {

  return (

    <>
      <Element name='PortFolio '>
        <div className='justify-center items-center flex flex-col md:ml-15'>
          <p className=' text-3xl font-bold  pt-10 text-white'>PortFolio</p>
          <p className=' text-lg font-medium text-white mb-10'>Featured Projects</p>
          <div className='flex flex-wrap gap-4 ml-10 mb-20 md:ml-15'>

            {dataall.map((item, index) => (
              <div key={index} >
                <Projects item={item} />
              </div>
            ))}
          </div>
        </div>

      </Element>
    </>


  )

}

export default DataLoop