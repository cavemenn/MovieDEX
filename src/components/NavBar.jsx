import { Link } from "react-router-dom";

function NavBar({ watchlistCount}) {
    return (
        <nav>
            <Link to="/">MovieDEX</Link>
            <Link to="/watchlist">Watchlist ({watchlistCount})</Link>
        </nav>
    );
}

export default NavBar;