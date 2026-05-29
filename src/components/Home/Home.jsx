import React from 'react'
import { SiPanasonic } from 'react-icons/si'
import Button from '../Button/Button'
import { motion } from "framer-motion";





const Home = () => {
  
  return (

        <div className="mt-40 mb-5 flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20">
       
        
        {/* Text */}
          <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center md:text-left max-w-xl">
            
            <h1 className="text-3xl md:text-6xl font-semibold text-white">
              Are You Hacked ?
            </h1>


            <p className="mt-6 text-gray-400 text-sm md:text-lg">
              Anim aute id magna aliqua ad ad non deserunt sunt.
            </p>

            <div className="mt-6 flex justify-center md:justify-center gap-6">
              <Button val="Join Us Now"/>
              <a className="text-white cursor-pointer">Learn more →</a>
            </div>

          </motion.div>


         {/* Image */}
        <div className="flex justify-center">
          <img 
            src="anime.gif" 
            alt="" 
            className="w-52 h-52 md:w-100 md:h-100 object-cover rounded-xl"
          />
        </div>


        </div>
      
  )
}

export default Home