import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { Link } from "react-router-dom";
import { setMovies } from "./redux/MovieAction";

function MovieList() {
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.movies.movies);

  const fetchMovies = async () => {
    const res = await axios.get("http://localhost:3005/movies");
    dispatch(setMovies(res.data));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Movie Library</h2>
      <div className="row">
        {movies.map((movie) => (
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
                  <strong>Year:</strong> {movie.year} <br />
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

export default MovieList;
