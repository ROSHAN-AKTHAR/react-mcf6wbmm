import React, { useState, useEffect } from "react";
import "./style.css";

export default function App() {
  const API_KEY = "1ee89cbf";

  const [darkMode, setDarkMode] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loggedIn, setLoggedIn] = useState(false);

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedFavorites);
  }, []);

  function login() {
    if (user.email && user.password) {
      alert(
        isSignup
          ? "Signup Successful!"
          : "Login Successful!"
      );

      // User stays inside the app
      setLoggedIn(true);
    } else {
      alert("Please fill all fields");
    }
  }

  async function searchMovies() {
    if (!search) return;

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
      );

      const data = await response.json();

      if (data.Search) {
        setMovies(data.Search);
      } else {
        alert("No movies found");
      }
    } catch (error) {
      alert("Error fetching movies");
    }
  }

  function addFavorite(movie) {
    const alreadyExists = favorites.find(
      (fav) => fav.imdbID === movie.imdbID
    );

    if (alreadyExists) {
      alert("Already added to favorites");
      return;
    }

    const updatedFavorites = [...favorites, movie];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  }

  function removeFavorite(id) {
    const updatedFavorites = favorites.filter(
      (movie) => movie.imdbID !== id
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  }

  return (
    <div className={darkMode ? "dark app" : "light app"}>
      <h1>🎬 MovieVerse</h1>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {!loggedIn ? (
        <div className="login-box">
          <h2>{isSignup ? "Sign Up" : "Login"}</h2>

          {isSignup && (
            <input
              type="text"
              placeholder="Username"
              value={user.username}
              onChange={(e) =>
                setUser({
                  ...user,
                  username: e.target.value,
                })
              }
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) =>
              setUser({
                ...user,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) =>
              setUser({
                ...user,
                password: e.target.value,
              })
            }
          />

          <button onClick={login}>
            {isSignup ? "Sign Up" : "Login"}
          </button>

          <p
            className="toggle"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup
              ? "Already have an account? Login"
              : "Don't have an account? Sign Up"}
          </p>
        </div>
      ) : (
        <>
          <div className="search-section">
            <input
              type="text"
              placeholder="Search Movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={searchMovies}>
              Search
            </button>
          </div>

          <h2>Movies</h2>

          <div className="movie-grid">
            {movies.map((movie) => (
              <div
                className="card"
                key={movie.imdbID}
                onClick={() =>
                  window.open(
                    "https://www.netflix.com",
                    "_blank"
                  )
                }
                style={{ cursor: "pointer" }}
              >
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/200x300"
                  }
                  alt={movie.Title}
                />

                <h3>{movie.Title}</h3>

                <p>{movie.Year}</p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addFavorite(movie);
                  }}
                >
                  ❤️ Favorite
                </button>
              </div>
            ))}
          </div>

          <h2>⭐ Favorites</h2>

          <div className="movie-grid">
            {favorites.map((movie) => (
              <div className="card" key={movie.imdbID}>
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                />

                <h3>{movie.Title}</h3>

                <button
                  onClick={() =>
                    removeFavorite(movie.imdbID)
                  }
                >
                  ❌ Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}