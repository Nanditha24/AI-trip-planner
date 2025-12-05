import React from 'react'
import  {Button}  from "@/components/ui/button";
import { Link } from "react-router-dom";


function Hero() {
  return (
    <div className = 'flex flex-col items-center mx-56 gap-9 px-4 sm:px-8'> 
      <h1 className='font-extrabold text-[40px] text-center mt-16'>
        <span className='text-[#f56551]' >Discover Your Next Adventure with AI:</span> Personalized Itineraries at Your Fingertips
      </h1>
       <p className= 'text-xl text-gray-500 text-center'>
        Your personal trip planner and travel curator,creating custom itin tailored to your interests and budget
       </p>

      <Link to={'create-trip'}>

        <Button>Get Started</Button>
      </Link>

        <img src='/landing.png' className='-mt-[220]'/>
    </div>
  )
}

export default Hero