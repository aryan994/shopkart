import React from 'react'
import Profile from './profile'
import Navbar from '../Component/navbar';
import Header from './header';




//import Dashboard from './pages/dashboard';
// import Footer from './pages/footer';
//import Header from './pages/header';
// import Product from './pages/product';

function Dashboard(props) {
  return (
    <>
  
       <Navbar/>
    <Header/>

              <Product name="Laptop" price={45000} />

            <Product name="Mobile" price={15000} />

            <Product name="Tablet" price={20000} />
            <Dashboard username={username}/>  

                <h2>Product List</h2>

            {products.map((item, index) => (
                <h3 key={index}>{index} - {item}</h3>
            )) }

            <h2>My Store</h2>

            {isLoggedIn && <h3>Welcome User!</h3>}
              <h2>Welcome {user || "Guest"}</h2> 
              <Footer/>
                </>
  )
}

export default Dashboard
