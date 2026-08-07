import React from 'react';
import axios from 'axios';
import { useState } from "react";
import { useEffect } from "react";
import Card from "./components/Card.jsx";
const App=()=>{

  const[userData,setUserData]=useState([]);

  const [index ,setIndex]= useState(1)

  const getdata=async()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data);
  }

  useEffect(function(){
    getdata()
  },[index])

   let printUserData = (
  <h3 className="text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    Loading...
  </h3>
);
    if(userData.length>0){
      printUserData=userData.map(function(elem,idx){

        return <div key={idx}>
          <Card elem={elem}/>
        </div>
      })
    }
   
  
  return(
      <div className = 'bg-black h-screen overflow-auto p-3 text-white'> 
       <div className='flex flex-wrap gap-4'>
          {printUserData}
        </div>
        <div className="flex justify-center items-center gap-4 mt-6">
     <button
  className={`bg-yellow-400 text-black font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300 ${
    index === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-yellow-500"
  }`}
  disabled={index === 1}
  onClick={() => {
    if (index > 1) {
      setUserData([]);
      setIndex(index - 1);
    }
  }}
>
  Prev
</button>
       <h4>Page{index}</h4>

        <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300"
              onClick={()=>{
              setUserData([])
              setIndex(index+1)
        }}
        >
        Next
       </button>
</div>
      </div>
  )
}

export default App
