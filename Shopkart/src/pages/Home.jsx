import React, { useContext } from 'react'
import Counter from './Counter'
import UserContext from './UserContext'
import Reducer from './Reducer'


import './Home.css' ;
import { useState } from 'react';

function Home(){
   const[darkMode, setDarkMode] = useState(false);
   const [show, setshow] = useState(false);
   const [like, setLike] = useState(false);

   function toggleTheme() {
         setDarkMode(!darkMode);
   }
  return(
    <div className={darkMode ? "dark" : "light"} >
      <div className="container py-5">
        <h1>welcome to my E-Commerce website</h1>
        <button
           className="btn btn-primary"
                    onClick={toggleTheme}
                >
                    {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
                </button>


                <h2>Login Form</h2>


                <input type={show ? "text" : "password"}
                        placeholder='Enter Password'
                        className='form-control mb-3' />

                <button
                     className="btn btn-primary"
                     onClick={()=> setshow(!show)}>
                      {show ? "HIde Password"  : "Show Password"}
                      </button>   

                <h2>Like Button Example</h2>
                <button 
                  className="btn btn-primary"
                   onClick={() => setLike(!like)}>
                    {like ? "❤️ Liked" : "🤍 Like"}
                    </button>         


                        
            </div>
        </div>

        
  ) 
}

function Home_1() {
  const username=useContext(UserContext)
  return (
    <div>
      <h1>Welcome {username}</h1>
      <Counter/>

      <Reducer/>
    </div>
  )
}


export default Home
