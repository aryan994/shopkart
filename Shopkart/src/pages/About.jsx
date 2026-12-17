import React, { useCallback, useMemo, useState } from 'react'
import Form from './Form';

function About() {
  const[num,setNum]=useState(5);
  const [count,setCount]=useState(0);


  const[count1,setCount1]=useState(0);

  const showMessage=useCallback(()=>{
    console.log("Hello Students");
  },[]);


  const square=useMemo(()=>{
    console.log("calculating square of the number");
    return num *num;

  },[num])
  return (
    <div>
       <h2>Number :{num}</h2>
       <h2>Square :{square}</h2>
       <h2>Count :{count}</h2>

       <button onClick={()=>setNum(num+1)}>Change Number</button>
       <button onClick={()=>setCount(count+1)}>Increase Count</button>
       <br />
       <br />
       <h1>USECALLBACK</h1>
       <h2>Count :{count1}</h2>
       <button onClick={()=>setCount1(count1+1)}>Increase Count</button>

       <button onClick={showMessage}>Show Message</button>

       <Form/>
    </div>
  )
}

export default About
