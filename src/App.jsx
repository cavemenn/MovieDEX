import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home";
import Watchlist from "./pages/Watchlist";

function App() {
  const [watchlist, setWatchlist] = useState(() => {
    const savedWatchlist = localStorage.getItem("watchlist");
    return savedWatchlist ? JSON.parse(savedWatchlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  function addToWatchlist(movie) {
    const isAlreadyInWatchlist = watchlist.some((m) => m.imdbID === movie.imdbID);
    if (!isAlreadyInWatchlist) {
      setWatchlist([...watchlist, movie]);
    }
  }

  function removeFromWatchlist(movie) {
    setWatchlist(watchlist.filter((m) => m.imdbID !== movie.imdbID));
  }

  return (
    <div>
      <NavBar watchlistCount={watchlist.length} />
      <Routes>
        <Route 
        path="/" 
        element={
        <Home watchlist={watchlist} onAddToWatchlist={addToWatchlist} onRemoveFromWatchlist={removeFromWatchlist} />} />
        <Route path="/watchlist" element={<Watchlist watchlist={watchlist} onAddToWatchlist={addToWatchlist} onRemoveFromWatchlist={removeFromWatchlist} />}  />
      </Routes>
    </div>
  );
}

export default App;