import { Link } from "react-router-dom";
import logo from "../Images/calvix.png";
import "../styles/Navbar.css";

function Navbar(){
    return(
        <>
        <nav className="navbar">
            <img src={logo} alt="calvix technologies"/>
            <Link to="/home">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">contact</Link>
        </nav>
        </>
    )
}
export default Navbar;