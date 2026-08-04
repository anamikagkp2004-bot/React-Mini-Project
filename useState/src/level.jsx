import React, { useState } from 'react'

const Level =()=>{

  const[num,setNum]=useState({user:"anamika",age:10});

  const btnClicked=()=>{
    //setNum(prev=>({...prev,age:50}))
    const newNum={...num}
    newNum.user="Rahul"
    newNum.age=20
    setNum(newNum)
  }
  

      return(
      <div>
      <h1>{num.user}</h1>
      <h1>{num.age}</h1>
      <button onClick={btnClicked}>Change</button>
      
    </div>
  )
}
export default Level;