import { Link } from "react-router-dom";

function NavBar({ watchlistCount}) {
    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">MovieDEX</Link>
            <Link to="/watchlist" className="nav-link">Watchlist ({watchlistCount})</Link>
        </nav>
    );
}

export default NavBar;