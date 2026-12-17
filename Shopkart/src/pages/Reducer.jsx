import React, { useReducer } from 'react'

function reducer(state,action)
{
    if(action.type ==="NAME")
    {
        return{...state,name:action.value};
    }
     if(action.type ==="EMAIL")
    {
        return{...state,email:action.value};
    }
     if(action.type ==="COURSE")
    {
        return{...state,course:action.value};
    }
     if(action.type ==="RESET")
    {
        return{
            name:"",
            email:"",
            course:""
        };
    }
    return state;
    
}

function Reducer() {
    const [state,dispatch]=useReducer(reducer,{
        name:"",
        email:"",
        course:""
    });
  return (
    <div>
        <h2>Student Registration</h2>
        <input type="text" placeholder='Enter name' value={state.name}
        onChange={(e)=>dispatch({type:"NAME",value:e.target.value})}/>
      <br /> <br />
       <input type="text" placeholder='Enter email' value={state.email}
        onChange={(e)=>dispatch({type:"EMAIL",value:e.target.value})}/>
      <br /> <br />
      <select value={state.course} onChange={(e)=>dispatch({
        type:"COURSE",value:e.target.value })}>
            <option value="">Select Option</option>
            <option value="Java">Java</option>
            <option value="Python">Python</option>

      </select>
      <br />
      <button onClick={()=>dispatch({type:"RESET"})}>RESET</button>
      <hr />
      <h3>Student Details</h3>
      <p>Name:{state.name}</p>
      <p>Email:{state.email}</p>
      <p>Course:{state.course}</p>
    </div>
  );
}

export default Reducer