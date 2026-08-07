import React, { useState } from 'react'

const Basic =()=>{

  const[num,setNum]=useState(0);
  

      function increaseNum(){
        setNum(num+1)
      }

       function decreaseNum(){
        setNum(num-1)
      }

      return(
      <div>

      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
    </div>
  )
}
export default Basic;