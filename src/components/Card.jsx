import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoIosClose } from "react-icons/io";
import { motion, scale } from "motion/react"


export const Card = ({data,reference}) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.1}} dragElastic={0.1} dragTransition={{bounceStiffness:100, bounceDamping:10}} className="relative flex-shrink-0 w-60 h-72 bg-zinc-900/90 rounded-[40px] text-white px-6 py-10 overflow-hidden">
      <FaRegFileAlt />
      <p className="text-xm  mt-5 font-semibold leading-tight ">
        {data.desc}
      </p>
      <div className="footer absolute bottom-0  w-full left-0 ">
        <div className="flex items-center justify-between mb-1 py-3 px-8">
         <h5>{data.filesize}</h5>   
         <span className="w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center">
            {data.close ? <IoIosClose/>:<MdOutlineFileDownload color="#fff"/> }
            
         </span>
         
        </div>
        {data.tag.isOpen && (<div className={`tag w-full py-3 ${data.tag.tagColor ==="blue"?"bg-blue-600":"bg-green-600"} flex items-center justify-center`}>
            <h3 className="text-sm font-semibold">{data.tag.tagTitle}</h3>
        </div>)}
        
      </div>
    </motion.div>
  );
};
