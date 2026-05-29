import React from 'react'
import { motion } from 'framer-motion'

const Team = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }} 
      viewport={{ once: true }}
      className='flex flex-col gap-5 justify-center items-center w-full max-w-7xl px-4 scale-95'>
        <h1 className='text-3xl text-bolder mb-5'>Team</h1>
        <img src="cryx_1.jpg.jpeg" alt="" className='rounded-3xl'/>
    </motion.div>
  )
}

export default Team