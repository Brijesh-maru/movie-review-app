import React from 'react';
import Movie from './Movie';

const MovieList = ({ movies, addReview }) => {
  return (
    <div className="movie-list">
      {movies.map(movie => (
        <Movie key={movie.id} movie={movie} addReview={addReview} />
      ))}
    </div>
  );
};

export default MovieList;
