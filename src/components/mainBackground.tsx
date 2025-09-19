import React from "react";


const MainBackgroung:React.FC = () =>{

    return(
       <div  className="bg-zinc-900 h-full w-full flex flex-col justify-center items-center fixed z-[-1]">
         <p className="absolute bottom-40 text-zinc-600 font-bold text-2xl">These files are Moveable you can click and darg it every where</p>
          <h1 className="text-8xl text-zinc-800 font-bold">Documents.</h1>
       </div>
    );
}



export default MainBackgroung;