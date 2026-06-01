import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MoviesList.css";

function MoviesList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  return (
    <div className="movies-grid">
      {movies.map(movie => (
        <div key={movie.id} className="movie-card">
          <h3>{movie.title}</h3>
          <p>{movie.tagline}</p>
          <p>⭐ {movie.vote_average}/10</p>
          <Link to={`/movies/${movie.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default MoviesList;
