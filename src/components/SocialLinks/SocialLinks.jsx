import React from 'react'
import { FaInstagram, FaLinkedin, FaDiscord } from 'react-icons/fa'
import { BsBoxArrowUpRight } from 'react-icons/bs'

const socialLinks = [
  { name: 'Instagram', url: 'https://www.instagram.com/cryx.mnit/', icon: <FaInstagram size={30} /> },
  { name: 'Linkedin', url: 'https://www.linkedin.com/in/your-linkedin/', icon: <FaLinkedin size={30} /> },
  { name: 'Discord', url: 'https://discord.com/users/your-discord/', icon: <FaDiscord size={30} /> },
]

const SocialLinks = () => {
  return (
  
        <div className='flex gap-20'>

        {socialLinks.map((social) => (
            <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className='flex flex-col justify-center items-center gap-3 hover:text-white transition-colors'
                >
                {social.icon}
                <div className='flex items-center gap-2'>
                    <BsBoxArrowUpRight size={15} />
                    <p className='text-sm text-gray-300'>{social.name}</p>
                </div>
            </a>
        ))}
        </div>
   
  )
}

export default SocialLinks