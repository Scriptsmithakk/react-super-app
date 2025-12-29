import { Link } from 'react-router-dom';
import './Navbar.css';
function Navbar() {
    return (
        <nav className="nav-bar">
            <Link to="/" className="nav-logo">⚛️ SuperApp</Link>
            <div className="nav-links">
                <Link to="/" className="nav-link">Tasks</Link>
                <Link to="/stocks" className="nav-link">Stocks</Link>
            </div>
        </nav>
    )
}
export default Navbar;
