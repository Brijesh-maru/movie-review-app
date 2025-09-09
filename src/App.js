import logo from "./logo.svg";
import "./App.css";
import React, { useState } from "react";
import MovieList from "./MovieList";

function App() {
  const [movies, setMovies] = useState([
    { id: 1, title: "saiyara", reviews: [] },
    { id: 2, title: "pushpa", reviews: [] },
    { id: 3, title: "love ni bhavai", reviews: [] },
  ]);

  const addReview = (movieId, rating, comment) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === movieId
          ? { ...movie, reviews: [...movie.reviews, { rating, comment }] }
          : movie
      )
    );
  };
  return (
    <div className="App">
      <h1>Movie Review App</h1>
      <MovieList movies={movies} addReview={addReview} />
    </div>
  );
}

export default App;
