import { useContext } from 'react';
import CartContext from './CartContext';

function Cart() {

    const { cart, dispatch } = useContext(CartContext);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    return (
        <div className="container mt-4">

            <h2>Shopping Cart</h2>

            {cart.map(item => (
                <div className="card p-3 mb-3" key={item.id}>

                    <h5>{item.title}</h5>

                    <p>Price: ${item.price}</p>

                    <button
                        className="btn btn-secondary"
                        onClick={() => dispatch({
                            type: "DECREASE",
                            id: item.id
                        })}
                    >
                        -
                    </button>

                    <p>Quantity: {item.qty}</p>

                    <button
                        className="btn btn-secondary"
                        onClick={() => dispatch({
                            type: "INCREASE",
                            id: item.id
                        })}
                    >
                        +
                    </button>

                    <p>Subtotal: ${(item.price * item.qty).toFixed(2)}</p>

                </div>
            ))}

            <h3>Total Amount: ${total.toFixed(2)}</h3>

            <button
                className="btn btn-danger"
                onClick={() => dispatch({ type: "CLEAR" })}
            >
                Clear Cart
            </button>

        </div>
    );
}

export default Cart;