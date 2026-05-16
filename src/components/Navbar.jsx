import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="flex justify-between items-center px-8 py-5 border-b border-yellow-600">
            <h1 className="text-2xl font-bold text-yellow-500">
                LuxeCuts
            </h1>

            <div className="flex gap-6">
                <Link to="/">Home</Link>
                <Link to="/services">Services</Link>
                <Link to="/booking">Booking</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/about">About</Link>
            </div>
        </nav>
    );
}

export default Navbar;