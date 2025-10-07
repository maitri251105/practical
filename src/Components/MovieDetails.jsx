import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const fetchMovie = async () => {
    const res = await axios.get(`http://localhost:3005/movies/${id}`);
    setMovie(res.data);
  };

  useEffect(() => {
    fetchMovie();
  }, [id]);

  if (!movie) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <img
            src={movie.poster}
            alt={movie.title}
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-8">
          <h2>{movie.title}</h2>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Rating:</strong> {movie.rating}</p>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Price:</strong> ${movie.price}</p>
          <p>{movie.description}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
