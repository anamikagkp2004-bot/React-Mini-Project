import React, { useState } from 'react'

const Level2 =()=>{

  const[num,setNum]=useState([10,20,30]);

  const btnClicked=()=>{
    const newNum=[...num]
    newNum.push(40)
    setNum(newNum)
  }
  

      return(
      <div>
      <h1>{num}</h1>
      
      <button onClick={btnClicked}>Change</button>
      
    </div>
  )
}
export default Level2;