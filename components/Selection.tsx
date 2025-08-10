import React from 'react'
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { projects } from "@/data";
import { div } from 'motion/react-client';
import { PinContainer } from './ui/3d-pin';
import { FaLocationArrow } from 'react-icons/fa';

const Selection = () => {
  return (
    <section id='project'>
        <div className='py-20 container'>
           <TextGenerateEffect
             words='A small selection of recent projects'
             className='text-center'
           />
        </div>
       

        <div className='flex flex-wrap justify-center text-white p-4 gap-x-24 gap-y-8 lg:gap-x-60 -mt-5'>
            {projects.map(({id,title,des,img,iconLists,link})=>(
                  <div key={id} className=' flex  lg:min-h-[32.5rem] h-[25rem] items-center
                    justify-center sm:w-96 w-[80vw] lg:-mb-15  sm:mb-10 scale-[1.2]
                     '>
                   <PinContainer title={link} href={link}>
                       <div className='relative flex items-center justify-center
                       ovrerflow-hidden sm:w-96 w-[80vw] scale-[1] h-[20vh] '>
                        <div className='relative w-full h-ful  '>
                          <img src="/bg.png" alt="bg-img" />
                        </div>
                        <img 
                         src={img} 
                         alt={title} 
                         className='z-10 absolute bottom-0'  />
                       </div>
                       <h1 className='font-bold mt-5 lg-text-2xl md:text-xl text-base
                        line-clamp-1'>
                        {title}
                       </h1>
                       <p className='lg:text-xl text-neutral-400 lf:font-normal 
                        font-light text-sm line-clamp-2'>
                        {des}
                       </p>

                       <div className='justify-between flex items-center'>
                        <div className=' flex mt-7  '>
                          {iconLists.map((icon,index) => (
                            <div className='border mx-1 border-white/[0.2]
                             bg-black rounded-full lg:w-10 lg:h-10 w-8
                              h-8 flex justify-center items-center'>
                              <img src={icon} alt={icon} 
                               className='p-2' />
                            </div>
                          ))}
                        </div>  
                        

                        <div className='flex justify-center items-center'>
                            <p className='flex lg:text-s md:text-xs text-sm
                            text-purple-400'>Check Live Site</p>
                            <FaLocationArrow color='#CBACF9' className='ms-3'/>
                        </div>
                       </div>
                   </PinContainer>
                  </div>
            ))}
        </div>

    </section>
  )
}

export default Selection
