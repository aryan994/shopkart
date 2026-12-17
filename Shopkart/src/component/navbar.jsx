import { Link } from 'react-router-dom';

function Navbar() {

    const user = JSON.parse(localStorage.getItem("user"));

    function handleLogout() {
        localStorage.removeItem("user");
        alert("Logout Successful!");
        window.location.reload();
    }

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container-fluid">

                <Link className="navbar-brand" to="/">
                    ShopKart
                </Link>

                <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu">

                    <span className="navbar-toggler-icon"></span>

                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">Contact</Link>
                        </li>

                        {/* Guest Menu */}

                        {!user && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">
                                        Login
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}

                        {/* User Menu */}

                        {user?.role === "USER" && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/products">
                                        Products
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/cart">
                                        Cart
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/wishlist">
                                        Wishlist
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/profile">
                                        Profile
                                    </Link>
                                </li>
                            </>
                        )}

                        {/* Admin Menu */}

                        {user?.role === "ADMIN" && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/dashboard">
                                        Dashboard
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/products">
                                        Manage Products
                                    </Link>
                                </li>
                            </>
                        )}

                        {/* Logout */}

                        {user && (
                            <li className="nav-item">
                                <button
                                    className="btn btn-danger ms-2"
                                    onClick={handleLogout}>
                                    Logout
                                </button>
                            </li>
                        )}

                    </ul>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;

