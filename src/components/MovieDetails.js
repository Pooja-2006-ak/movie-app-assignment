import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  const releaseDate = new Date(movie.release_date).toLocaleDateString();
  const runtimeMinutes = movie.runtime;

  return (
    <div>
      <h2>{movie.title}</h2>
      <p>{movie.tagline}</p>
      <p>⭐ {movie.vote_average}/10</p>
      <p>Release Date: {releaseDate}</p>
      <p>Runtime: {runtimeMinutes} minutes</p>
      <Link to="/">⬅ Back to Movies List</Link>
    </div>
  );
}

export default MovieDetails;
