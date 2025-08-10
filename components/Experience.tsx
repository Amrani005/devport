import { workExperience } from '@/data'
import React from 'react'
import { Button } from './ui/MovingBorder'

const Experience = () => {
  return (
    <div className='container '>
           <div className='justify-center flex text-6xl
              font-bold font-sans lg:mt-20 mb-10 lg:text-8xl'>
               <h1 className='heading  text-neutral-50'> My 
                 <span className='text-purple-400'> work experience</span> 
               </h1> 
            </div>

            <div className='w-full  mt-12 grid-cols-1 sm:scale-[0.9]  lg:grid-cols-4
             grid lg:grid gap-10 '>
                 {workExperience.map((card) => (
                    <Button borderRadius="2rem" >
                        <div className='flex lg:flex-row flex-col p-3
                         py-6 gap-2 lg:items-center md:p-5 lg:p-10 '>
                           <img 
                             src={card.thumbnail}
                             alt={card.thumbnail}
                             className='lg:w-32 md:w-20 w-16'
                           />

                           <div className='lg:ms-5'>
                              <h1 className='text-start text-xl
                               font-bold md:text-2xl'>
                                 {card.title}
                              </h1>
                              <p className='text-start font-semibold 
                              text-white-100 mt-3'>
                                 {card.desc}
                              </p>
                           </div>
                        </div>
                       
                    </Button>
                 ))}
            </div>
    </div>
  )
}

export default Experience
