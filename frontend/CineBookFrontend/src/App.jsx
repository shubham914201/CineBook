import './App.css'
import Home from "./pages/Home";
import MovieDetails from "./components/MovieDetails";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import ShowSelection from "./components/ShowSelection";
      const movies=[
        {
          id:1,
          name:"Intersteller",
          genre:"Sci-Fi / Adventure",
          rating:8.7,
          image:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
          duration: "2h 49m",
          language: "English",
          description: "A team of explorers travels beyond this galaxy to discover a new home for humanity.",
        },
        {
           id: 2,
           name: "The Batman",
           genre: "Action / Crime",
           rating: 7.8,
           image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
           duration: "2h 56m",
           language: "English",
           description: "Batman investigates corruption in Gotham City while pursuing a mysterious criminal.",
        },
        {
           id: 3,
           name: "Avengers: Endgame",
           genre: "Action / Fantasy",
           rating: 8.4,
           duration: "3h 1m",
           language: "English",
           description: "The Avengers unite for one final mission to restore the universe.",
           image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
        },
        {
           id: 4,
           name: "Joker",
           genre: "Drama / Thriller",
           rating: 8.2,
           duration: "2h 2m",
           language: "English",
           description: "A troubled comedian descends into madness in Gotham City.",
           image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
        }
      ]

      
function MovieDetailsRoute() {

  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2>Movie not found!</h2>;
  }
  
    return (
    <MovieDetails
      movie={movie}
      onBack={() => navigate("/")}
    />
  );
}

function App() {

   return (

    <Routes>
      <Route
        path="/"
        element={<Home movies={movies}/>}
        >
      </Route>

      <Route
        path="/movie/:id"
        element={<MovieDetailsRoute/>}
        >
      </Route>

       <Route
       path="/book/:id"
       element={<ShowSelection />}
       />
    </Routes>
     /*
      const filteredMovies=movies.filter((movie)=>
        movie.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <div>
      <Navbar search={search} setSearch={setSearch}/>
      {selectedMovie?(
        <MovieDetails 
        movie={selectedMovie}
        onBack={()=>{setSelectedMovie(null)}}
        />
      ):(
      <>
      <div className="hero">
        <h1>Welcome to CineBook</h1>
        <p>Book your favourite movies and enjoy the show!</p>
        <button className='book-btn'>Explore Movies</button>
      </div>

      <div className="movies-section">
           <h2>now showing</h2>
           <div className="movie-container">
                {filteredMovies.map((movie)=>(
                   <MovieCard 
                     key={movie.id}
                     movie={movie}
                     onBookNow={setSelectedMovie}
                     >
                     </MovieCard>
                ))}
            </div>
                {filteredMovies.length === 0 && (
            <p>No movies found!</p>
          )}
           </div>
      </>
      )}
    </div>

    */
  );
}     
    export default App
