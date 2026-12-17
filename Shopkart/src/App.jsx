import './App.css';
import Navbar from './Component/navbar';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import UserContext from './pages/UserContext';

import ProductList from './pages/ProductList';
import Cart from './pages/Cart';

import { CartProvider } from './pages/CartContext';
import WishlistContext, { WishlistProvider } from './pages/WishlistContext';
import Wishlist from './pages/Wishlist';

import Login from './pages/Login';
import Register from './pages/Rejister';
import Dashboard from './pages/dashboard';
import Profile from './pages/profile';

function App() {

    const username = "Krishnali";

    return (
        <UserContext.Provider value={username}>

            <CartProvider>

                <WishlistProvider>

                <BrowserRouter>

                    <Navbar />

                <Routes>

    <Route path="/" element={<Home />} />

    <Route path="/about" element={<About />} />

    <Route path="/contact" element={<Contact />} />

    <Route path="/products" element={<ProductList />} />

    <Route path="/cart" element={<Cart />} />

    <Route path="/wishlist" element={<Wishlist />} />

    <Route path="/login" element={<Login />} />

    <Route path="/register" element={<Register />} />

    <Route path="/dashboard" element={<Dashboard />} />

    <Route path="/profile" element={<Profile />} />

</Routes>

                </BrowserRouter>
                </WishlistProvider>

            </CartProvider>

        </UserContext.Provider>
    );
}

export default App;
