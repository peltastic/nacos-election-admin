import React from "react";

const VoteSkeleton = () => {
  return (
    <div className="w-full">
      <div className="flex px-4 py-4 rounded-md items-center mb-4 h-[6rem] animate-pulse bg-[#22222266]">
        <div className="bg-[#22222266] w-[4rem] h-[4rem] grid place-items-center mr-4 rounded-md"></div>
        <div className="mr-auto">
          <div className="w-[10rem] h-[1rem] bg-[#22222266] mb-2 rounded-md"></div>
          <div className="w-[5rem] h-[1rem] bg-[#22222266] rounded-md"></div>
        </div>
        <div className="w-[2rem] h-[2rem] rounded-full bg-[#22222266]"></div>
      </div>
      <div className="flex px-4 py-4 rounded-md items-center mb-4 h-[6rem] animate-pulse bg-[#22222266]">
        <div className="bg-[#22222266] w-[4rem] h-[4rem] grid place-items-center mr-4 rounded-md"></div>
        <div className="mr-auto">
          <div className="w-[10rem] h-[1rem] bg-[#22222266] mb-2 rounded-md"></div>
          <div className="w-[5rem] h-[1rem] bg-[#22222266] rounded-md"></div>
        </div>
        <div className="w-[2rem] h-[2rem] rounded-full bg-[#22222266]"></div>
      </div>
      <div className="flex px-4 py-4 rounded-md items-center mb-4 h-[6rem] animate-pulse bg-[#22222266]">
        <div className="bg-[#22222266] w-[4rem] h-[4rem] grid place-items-center mr-4 rounded-md"></div>
        <div className="mr-auto">
          <div className="w-[10rem] h-[1rem] bg-[#22222266] mb-2 rounded-md"></div>
          <div className="w-[5rem] h-[1rem] bg-[#22222266] rounded-md"></div>
        </div>
        <div className="w-[2rem] h-[2rem] rounded-full bg-[#22222266]"></div>
      </div>
    </div>
  );
};

export default VoteSkeleton;
