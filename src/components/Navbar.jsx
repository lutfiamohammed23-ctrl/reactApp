import { Link } from "react-router-dom";
import '../App.css'
import './Navbar.css'

export default function Navbar() {
    return(
        <div className="navbar">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/About">About</Link>
                <Link to="/Login">Login</Link>
                <Link to="/Table">Table</Link>
            </nav>
        </div>
    );
}