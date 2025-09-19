import React from"react";
import { FaFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { motion, scale } from "framer-motion";

type CardProps = {
  containerRef:React.RefObject<HTMLDivElement>;
}



const Cards:React.FC<CardProps> = ({containerRef}) => {
    return(
      <motion.div drag dragConstraints={containerRef} whileDrag={{scale: 1.1}}  className="bg-zinc-600/50 relative rounded-xl h-[360px] w-[280px] overflow-hidden m-3">

       <FaFileAlt className="m-3 text-3xl text-zinc-500"/>

       <p className="p-3 text-[1.1rem] text-zinc-500 font-semibold">Lorem ipsum dolor sit amet 
        consectetur adipisicing elit.
         Ducimus accusantium magnam
          tempora aperiam?</p>

         <MdOutlineFileDownload className="absolute mr-3 mb-2 text-zinc-300 text-3xl right-0 bottom-[50px]"/>
    
          <h1 className="text-zinc-300 text-[1.1rem] absolute m-2 bottom-[50px]">9.5 MB</h1>



       <button className="bg-green-400 absolute bottom-0 w-full py-2 font-bold text-white text-1xl">
        Download now
       </button>

      </motion.div>
    );
}

export default Cards;