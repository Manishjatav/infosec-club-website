import React from 'react'
import { motion } from 'framer-motion'

const TeamMember = ({position,desc,img,isImgRight}) => {
  return (

    <>
        {
            isImgRight ? (
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }} 
                    viewport={{ once: true }}
                    className='flex flex-col md:flex-row items-center gap-40 px-4 m-2'
                    >

                    {/* Info */}
                    <div className='flex flex-col gap-4 text-center items-center md:text-left'>
                        <h1 className='text-4xl font-semibold'>
                            {position}
                        </h1>

                        <p className='text-gray-400 text-sm md:text-base max max-w-md'>
                            {desc}
                        </p>

                        <button className='bg-purple-600 px-4 py-2 rounded-lg w-fit mx-auto md:mx-0'>
                            Contact
                        </button>
                    </div>

                    {/* Image */}
                    <div>
                        <img 
                        src={img} 
                        alt="team member" 
                        className='h-[55vh] w-auto object-cover rounded-2xl'
                        />
                    </div>

                </motion.div>
            ) :
            (
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className='flex flex-col md:flex-row items-center gap-40 px-4 m-2'
                    >

                    {/* Image */}
                    <div>
                        <img 
                        src={img} 
                        alt="team member" 
                        className='h-[55vh] w-auto object-cover rounded-2xl'
                        />
                    </div>

                    {/* Info */}
                    <div className='flex flex-col gap-4 text-center md:text-left items-center'>
                        <h1 className='text-4xl font-semibold'>
                            {position}
                        </h1>

                        <p className='text-gray-400 text-sm md:text-base max max-w-md'>
                            {desc}
                        </p>

                        <button className='bg-purple-600 px-4 py-2 rounded-lg w-fit mx-auto md:mx-0'>
                            Contact
                        </button>
                    </div>


                </motion.div>
            )
        }
    </>

    
  )
}

export default TeamMember