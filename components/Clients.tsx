
import React from 'react'
import { testimonials } from '@/data'
import { InfiniteMovingCards } from './ui/InfiniteMovingCards'
import { companies } from '@/data'

interface Company {
  id: string;
  img: string;
  name: string;
  nameImg: string;
}


const Clients = () => {
  return (
    
        <div className='container py-20' id='testimonials'>
            <div className='justify-center text-center flex text-6xl
            font-bold font-sans lg:mt-20 lg:text-8xl'>
               <h1 className='heading text-neutral-50'>Kind words from 
                 <span className='text-purple-400'> satisfied clients</span> 
               </h1> 
            </div>

            <InfiniteMovingCards items={testimonials} 
            speed="slow"
            direction="right"
            />
             
                <div className='mt-10 flex-wrap flex items-center justify-center
                 gap-4 md:gap-16 max-lg:mt-10'>
                    {companies.map(({id,img,name,nameImg })=>(
                        <div key={id} className='flex md:max-w-60 max-w-42
                         gap-2 mt-5 ml-4 '>
                            <img 
                              src={img}
                              alt={name}
                              className='md:w-14 w-10'
                            />
                             <img 
                              src={nameImg}
                              alt={name}
                              className='md:w-30 w-25'
                            />
                        </div>
                    ))}
                </div>
               
             
        </div>
    
  )
}

export default Clients
