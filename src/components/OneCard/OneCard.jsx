import React from 'react'
import Button from '../Button/Button'
import { CiLocationArrow1 } from "react-icons/ci";

const OneCard = ({eventdetail}) => {


  return (

        <div className="rounded-2xl shadow-md overflow-hidden flex-wrap border-[1px] border-sky-500/30">

            {/* Image */}
            <img 
                src={eventdetail.img} 
                alt="team"
                className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-5">

                <h2 className="text-lg font-semibold text-gray-400">
                    {eventdetail.eventname}
                </h2>

                <p className="text-gray-500 mt-2 text-sm leading-relaxed w-full h-17">
                    {eventdetail.desc}
                </p>

                <div className="mt-4 flex gap-3">
                    <Button val="Team Cryx"/>
                    <a className='flex gap-1 items-center justify-center'>
                        <a href='Reports-1.pdf' className='text-gray-400 text-sm'>See in Detail</a>
                        <CiLocationArrow1 size={12}/>
                    </a>
                </div>
                

            </div>

        </div>

  )
}

export default OneCard