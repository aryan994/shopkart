import React, { useState } from 'react'

function Counter() {
    const[count,setcount]=useState(0);
    const[name,setname]=useState("");
    function showmessage()
    {
      alert("button is clicked");
    }
  return (
    <div>
      <h2>Count:{count}</h2>
      <button onClick={()=>setcount(count+1)}>Increase</button>
       <button onClick={()=>setcount(count-1)}>Decrease</button>
        <button onClick={()=>setcount(0)}>Reset</button>



        <button onClick={showmessage}>click me</button>

        <input type="text" onChange={(e)=>setname(e.target.value)} />


        <h2>Hello {name}</h2>
    </div>
  )
}

export default Counter
