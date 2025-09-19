import React, { useRef } from "react";
import Cards from "./cards";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="h-screen w-full z-[3] flex p-4">
      <Cards containerRef={containerRef} />
      <Cards containerRef={containerRef} />
      <Cards containerRef={containerRef} />
    </div>
  );
};

export default Hero;
