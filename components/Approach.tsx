import React from 'react'
import { HoverEffect } from './ui/HoverEffect'
import { Card } from './ui/HoverEffect'

const Approach = () => {
  return (
    <div className='container mt-20  '>
        <div className='mt-15 text-center font-bold mb-10'>
          <p className='text-6xl lg:text-8xl text-amber-50'>My 
            <span className='text-purple-400 text-6xl lg:text-8xl '> approach</span>
          </p>
        </div>

        
          
          <HoverEffect  
           items={projects}
           className='gap-5 lg:gap-10  '
          />
          
        
       
       
    </div>
  )
  
}

export default Approach

export const projects = [
  {
    title: "Planning & Strategy.",
    description:"We'll collaborate to map out your website's goals, target audience, and key functionalities. We'll discuss things like site structure, navigation, and content requirements.",
    link: "#planning-strategy"
  },
  {
    title: "Devlopement & Progress Update.",
    description:
      "Once we agree on the plan, I cue my lofi playlist and dive into coding. From initial sketches to polished code, I keep you updated every step of the way.",
    link: "#development-progress"
  },
  {
    title: "Developement & lunch.",
    description:
      "This is where the magic happens! Based on the approved design, I'll translate everything into functional code, building your website from the ground up.",
    link: "#development-launch"
  },
 
];