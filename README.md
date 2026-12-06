# MovieDEX

A movie discovery web app built with React and the OMDb API. Search for any movie, filter the results, browse through pages, and save your favourites to a personal watchlist.

**Live demo:** https://movie-dex-eight.vercel.app/

![Home Page](<Screenshot From 2026-12-06 23-40-21.png>)
![Watchlist Page](<Screenshot From 2026-12-06 23-41-24.png>)

## Features

- **Search movies** by title using the OMDb API
- **Filter results** by title or by year (year accepts numbers only)
- **Pagination** with Previous and Next button
- **Total results count** and number of movies currently shown
- **Watchlist** page to view all your saved movies
- **Add and remove** movies from the watchlist directly on the movie cards
- **No duplicates**: each movie is identified by its unique `imdbID`
- **Live watchlist counter** in the navbar
- **Saved in your browser**: the watchlist is stored in `localStorage`, so it is still there after refreshing or reopening the browser
- **Loading and error messages** for slow connections, failed requests and searches with no results
- **Responsive design**: 3 columns on large screens, 2 on tablets, 1 on phones

## Tech Stack

- React
- JavaScript
- Vite
- React Router
- OMDb API
- localStorage
- CSS
- Vercel (deployment)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/MovieDEX.git
cd MovieDEX
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your API key

Get a free key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx), then create a file called `.env` in the project root:

```env
VITE_OMDB_API_KEY=your_api_key_here
```

### 4. Run the app

```bash
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`).

## Credits

Movie data provided by the [OMDb API](https://www.omdbapi.com/).