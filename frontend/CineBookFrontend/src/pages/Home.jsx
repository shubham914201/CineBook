import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";

function Home({ movies }) {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredMovies = movies.filter((movie) =>
    movie.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />

      <div className="hero">
        <h1>Welcome to CineBook</h1>
        <p>Book your favourite movies and enjoy the show!</p>
        <button className="book-btn">Explore Movies</button>
      </div>

      <div className="movies-section">
        <h2>Now Showing</h2>

        <div className="movie-container">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onBookNow={() => navigate(`/movie/${movie.id}`)}
            />
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <p>No movies found!</p>
        )}
      </div>
    </div>
  );
}

export default Home;