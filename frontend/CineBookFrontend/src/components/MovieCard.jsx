import React from 'react'

const MovieCard = ({movie, onBookNow}) => {
  return (
    <div className='movie-card'>
        
              <img
                   src={movie.image}
                   alt={movie.name}
                   className="movie-poster"
              />
            <h3>{movie.name}</h3>
            <p>{movie.genre}</p>
            <p>{movie.rating}/10</p>
            <button
             className='book-btn' 
             onClick={onBookNow}
            >
              Book Now</button>
             
    </div>
  )
}

export default MovieCard