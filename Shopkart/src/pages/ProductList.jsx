import React, { useState,useEffect, useContext } from 'react'
import CartContext from './CartContext';
import WishlistContext from './WishlistContext';

function ProductList() {
    const[products,setProducts]=useState([]);
    const[search,setSearch]=useState('');
    const {dispatch}=useContext(CartContext);
    const {addToWishlist}=useContext(WishlistContext);
    useEffect(()=>
    {
        fetch('https://fakestoreapi.com/products')
        .then(res=>res.json())
        .then(data=>setProducts(data));
    },[])

    const filteredProducts=products.filter(item=>item.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
        <h2>Our Products</h2>
        <input type="text" placeholder='Search Products..' onChange={(e)=>setSearch(e.target.value)} />
        {filteredProducts.map(item=>(
            <div key={item.id}>
                <h3>{item.title}</h3>
                <img src={item.image} width="100" alt={item.title} />
                <p>Price : Rs {item.price}</p>

                <button className='btn btn-primary' onClick={()=>dispatch(
                    {type:"ADD",product:item}
                )}>
                    Add to cart

                </button>


                <button
                  className="btn btn-danger mt-2"
                onClick={() => addToWishlist(item)}
                >
                  ❤️ Add to Wishlist
                </button>
                </div>
        
        ))}
    </div>
  )
}

export default ProductList