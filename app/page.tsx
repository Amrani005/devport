
import { FloatingNav } from "@/components/ui/FloatinNav";
import Hero from "@/components/Hero";
import { FaHome } from "react-icons/fa";
import Grid from "@/components/Grid";
import Selection from "@/components/Selection";
import { navItems } from "@/data";
import Clients from "@/components/Clients";
import Experience from "@/components/Experience";
import Approach from "@/components/Approach";
import Footer from "@/components/Footer"


export default function Home() {
    
  return (
    <main className="relative bg-[#000319] flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5 ">
      <div >
        <div className="max-w-7xl h-full mb-20 w-full overflow-hidden">
        <FloatingNav navItems={navItems}/>
        <Hero/>
        <Grid/>
        <Selection/>
        <Clients/>
        <Experience/>
        <Approach/>
        <Footer/>
      </div>
      </div>
      
     
    </main>
  
   
  );
}
