import React from 'react'
import TeamMember from '../components/TeamMembers/TeamMembers.jsx'
import Suggestion from '../components/Suggestion/Suggestion.jsx'
import CursorGlow from '../components/Glow/Glow.jsx'
import Home from '../components/Home/Home.jsx'
import Contact from '../components/Contact/Contact.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import Footer from '../components/Footer/Footer.jsx'
import Team from '../components/Team/Team.jsx'
import Cards from '../components/Cards/Cards.jsx'
import SocialLinks  from '../components/SocialLinks/SocialLinks.jsx'
import Login from '../Login/Login.jsx'




const Homepage = () => {
  let desc = "Lorem imi molestias eum officia iste rem, rerum omnis libero quis cum fugit est aspernatur excepturi, laborum eius autem sit cupiditate et quaerat!";

  return (
    
    
    <div className="relative flex flex-col justify-center items-center bg-[#020617] min-h-screen text-white overflow-x-hidden">

    <div class="fixed top-[-10rem] left-[-10rem] w-[40rem] h-[40rem] bg-pink-300/30 rounded-full blur-[20rem] animate-blob"></div>
     <div class="fixed bottom-[-10rem] right-[-10rem] w-[40rem] h-[40rem] bg-blue-500/30 rounded-full blur-[20rem] animate-blob animation-delay-2000"></div>

      <main className='flex flex-col justify-center items-center bg-[#020617] h-auto text-white gap-15'>
        <Navbar/>
        
        <Home/>
        <Team/>
        <TeamMember position="Joint Secretory" desc={desc} img="shivam.png" isImgRight={true}/>
        <TeamMember position="General Secretory" desc={desc} img="Swarnim.png" isImgRight={false}/>
        <Cards/>
        <TeamMember position="Mnit Jaipur" desc={desc} img="mnit.png" isImgRight={true}/>
        <Contact/>
        <Suggestion/>
        <SocialLinks/>
        <Footer/>
        <CursorGlow/>

      </main>
        
    </div>
  )
}

export default Homepage