import React from 'react'
import MagicButton from './MagicButton'
import { FaLocationArrow } from 'react-icons/fa'
import { socialMedia } from '@/data'
import { div } from 'motion/react-client'

const Footer = () => {
  return (
    <footer className='container w-full h-full mt-20 ' id='contact'>

        <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full opacity-50 "
        />
      </div>

        <div className='flex flex-col items-center'>
            <div className=' heading  text-center
             font-bold text-amber-50 text-6xl lg:text-7xl '>
             <p >Ready to take 
                <span className='text-purple-400'> your </span>
                digital presenece to the next level?
              </p>
            
              <p className='text-2xl font-light text-zinc-500
              mt-5'>
                Reach out to me today and let's discus
                how i can help you achieve your goals.
              </p>
            </div>

            <a href="#about" className='mt-10 scale-[1.2] '>
              <MagicButton
              icon={<FaLocationArrow/>}
              position='right'
              title="Let's get in touch"
           /></a>
        </div>
        
        
            <div className=' flex flex-col items-center mt-30 md:flex-row
             justify-center lg:justify-between'>
             <p className='md:text-base font-light text-zinc-500'>
                Copyright @ 2025 Seddik
             </p> 
             <div className='flex flex-row gap-3 mt-3 '>
                {socialMedia.map((index) => (
                     <div className='w-12 h-12 bg-opacity-75 bg-[#000319] 
                       justify-center flex border border-[#242a5c] cursor-pointer rounded-2xl'>
                       <img src={index.img} alt={index.img} height={20} width={20} />
                     </div>
               ))}
             </div>
              
            </div>  
               
           

            
                  
          

        

        
    </footer>
        
       
    
  )
}

export default Footer
