import { Link } from "react-router-dom";

function NavBar() {
    return (
        <nav>
            <Link to="/">MovieDEX</Link>
            <Link to="/watchlist">Watchlist</Link>
        </nav>
    );
}

export default NavBar;