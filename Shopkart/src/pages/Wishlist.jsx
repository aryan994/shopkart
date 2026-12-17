import { useContext } from 'react';
import WishlistContext from './WishlistContext';

function Wishlist() {

    const { wishlist, addToWishlist } = useContext(WishlistContext);

    return (
        <div className="container mt-4">

            <h2>My Wishlist</h2>

            {wishlist.map(item => (

                <div className="card p-3 mb-3" key={item.id}>

                    <img
                        src={item.image}
                        width="100"
                        alt={item.title}
                    />

                    <h5>{item.title}</h5>

                    <p>Price: ${item.price}</p>

                    <button
                        className="btn btn-danger"
                        onClick={() => addToWishlist(item)}
                    >
                        Remove
                    </button>

                </div>

            ))}

            {wishlist.length === 0 && <p>No products in wishlist.</p>}

        </div>
    );
}

export default Wishlist;