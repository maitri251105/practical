import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchMovies = async () => {
    const res = await axios.get(`http://localhost:3005/movies`);
    const filtered = res.data.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  useEffect(() => {
    searchMovies();
  }, [query]);

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Search Movies</h3>
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Type movie name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="row">
        {results.map((movie) => (
          <div className="col-md-4 mb-4" key={movie.id}>
            <div className="card h-100 shadow">
              <img
                src={movie.poster}
                alt={movie.title}
                className="card-img-top"
                style={{ height: "600px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>
                <p className="card-text">
                  <strong>Genre:</strong> {movie.genre} <br />
                  <strong>Year:</strong> {movie.year}
                </p>
                <Link
                  to={`/movies/${movie.id}`}
                  className="btn btn-primary w-100"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieSearch;
