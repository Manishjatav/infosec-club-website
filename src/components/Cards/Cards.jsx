import React from 'react'
import OneCard from '../OneCard/OneCard'
import { motion } from "framer-motion";


const Cards = () => {

    const EventsList = [
        {img : "ctf.png" ,eventname : "Capture The Flag", desc : "CTF is a cybersecurity competition where participants solve challenges to find hidden Flags"},
        {img : "grp1.png" ,eventname : "Workshops", desc : "Workshops that cover basics of cybersecurity, networking, and hacking topics etc."},
        {img : "session.png" ,eventname : "Intractive Session", desc : "Blackout Protocol is a fun event with exciting challenges."},        
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="min-h-[60vh] md:min-h-[70vh] flex flex-col items-center justify-top p-6 w-full max-w-7xl mx-auto border-[1px] border-sky-500/30 rounded-3xl">
            
            <h1 className='text-3xl mb-12 mt-7'>Events & Workshops</h1>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl'>
                
                {EventsList.map((item, index) => (
                    <OneCard key={index} eventdetail={item} />
                ))}

            </div>


        </motion.div>
    )
}

export default Cards
