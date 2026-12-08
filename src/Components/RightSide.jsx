import React from 'react'

const RightSide = () => {
  return (
    <div className="h-svh bg-yellow-500 text-white  w-5/6">
     <div className="p-4 w-full bg-[#1f1f1f] flex flex-row justify-between">
       <div>
        <h3 className="text-2xl font-medium">Today</h3>
        <p className=""> Date </p>
       </div>
        <div className="flex flex-row gap-5">
        <input className=" outline-none  border-0.5 px-4 text-medium  rounded-xl bg-[#2A2A2A] text-white placeholder:text-gray-500" type="text" placeholder="Search Tasks"  />
        <button className="bg-white w-30 text-medium text-black px-4  rounded-xl"> + New Task</button>
       </div>
     </div>
    </div>
  )
}

export default RightSide