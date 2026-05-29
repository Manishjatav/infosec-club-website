import React, { useEffect, useState } from 'react'
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiLibretranslate } from "react-icons/si";
import Button from '../Button/Button';
import { MdLogin } from "react-icons/md";
import { Link } from 'react-router-dom';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSession, setActiveSession] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // smooth scroll function
  const handleMenuItemsClick = (sectionId) => {
        setActiveSession(sectionId)
        setIsOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // 

  const MenuItems = [
    {id : "home" ,lable : "Home", path : "/"},
    {id : "events" ,lable : "Events", path : "#event"},
    {id : "workshop" ,lable : "Workshops", path : "/login"},
    {id : "contact" ,lable : "Contact Us", path : "/login"},
    {id : "ourteam" ,lable : "Our Team", path : "/login"},
    
  ]


  return (
   <nav className={`fixed top-0 w-full z-50 flex items-center justify-between px-[7vw] py-[3vh] 
      md:px-[6vw] lg:px-[10vw] gap-x-9 transition duration-300 bg-white/5 backdrop-blur-md ${
        isScrolled ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-tranparent"
      }`}>
        
      {/* logo */}
      <div className='flex items-center justify-center'>
        <img src='logo.png' alt='no' className='w-auto h-7'></img>
      </div>


      {/* nav items */}
      <div >
        <ul className='hidden md:flex space-x-4'>
          {MenuItems.map((item) =>{

              return (
                <Link to={item.path}>
                  <li key={item.id} className="hover:text-[#8b34ce]">
                    <button className='cursor-pointer' onClick={() => handleMenuItemsClick(item.id)}>{item.lable}</button>
                  </li>
                </Link>
                
              )

            })}
        </ul>

      </div>
      

      {/* nav button */}
      <div className='hidden md:flex items-center gap-4'>
          <Link to="/login"
            className='text-grey-300 hover:text-[grey-bg-mist-800] cursor-pointer flex gap-1 hover:text-purple-600'
          > 
            Login
            <MdLogin size={24}/>
          </Link>

          <Button val="Join Us Now"/>
      </div>

      {/* links */}
        {/* <div className='hidden md:flex gap-3 '>

          <a href="https://github.com/Manishjatav"
            target='_blank'
            rel='noopener noreferrer'
            className='text-grey-300 hover:text-[grey-bg-mist-800] cursor-pointer'
          >
            <FaGithub size={24}/>
          </a>

          <a href="https://github.com/Manishjatav"
            target='_blank'
            rel='noopener noreferrer'
            className='text-grey-300 hover:text-[grey-bg-mist-800] cursor-pointer'
          >
            <FaLinkedin size={24}/>
          </a>

          <a href="https://github.com/Manishjatav"
            target='_blank'
            rel='noopener noreferrer'
            className='text-grey-300 hover:text-[grey-bg-mist-800] cursor-pointer'
          >
            <SiLeetcode size={24}/>
          </a>

        </div> */}


       {/* for Mobile screeen*/} 
       <div className='md:hidden'>
          { 
            isOpen ? (
              <FiX className='text-3xl text-[voilet] cursor-pointer' onClick={() => setIsOpen(false)}/>
            ) :
            <FiMenu className='text-3xl' onClick={() =>{setIsOpen(true)}}/>
          }

       </div>

      
        {/* Mobile Menu Items */}
        {isOpen && (
          
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">

            <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
              {MenuItems.map((item) => (
                <li
                  key={item.id}
                  className={`cursor-pointer hover:text-white ${
                    activeSession === item.id ? "text-[#8245ec]" : ""
                  }`}
                >
                  <button onClick={() => handleMenuItemsClick(item.id)}>
                    {item.lable}
                  </button>
                </li>
              ))}

              <div className="flex space-x-4">
                <a
                  href="https://github.com/codingmastr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white"
                >
                  <FaGithub size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/tarun-kaushik-553b441a4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white"
                >
                  <FaLinkedin size={24} />
                </a>
              </div>

            </ul>

          </div>
        )}



    </nav>
  )
}

export default Navbar