import { useNavigate } from 'react-router-dom';
import './MovieDetails.css'
const MovieDetails = ({movie, onBack}) => {
  const navigate = useNavigate();

  return (
      <div className="movie-details">
        <img src={movie.image} alt={movie.name} />

        <div>
            <h1>{movie.name}</h1>
            <p>Genre:{movie.genre}</p>
            <p>Rating: {movie.rating}</p>
            <p>Duration:{movie.duration}</p>
            <p>Language:{movie.language}</p>
            <p>{movie.description}</p>
            <button onClick={()=>navigate(`/book/${movie.id}`)}>Select Show</button>
            <button className='back-btn' onClick={onBack}> ← Back to Movies</button>
        </div>
      </div>
  )
}

export default MovieDetails