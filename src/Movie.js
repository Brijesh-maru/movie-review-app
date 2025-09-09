import React, { useState } from "react";

const Movie = ({ movie, addReview }) => {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating || !comment) return;
    addReview(movie.id, Number(rating), comment);
    setRating("");
    setComment("");
  };

  const averageRating =
    movie.reviews.reduce((acc, r) => acc + r.rating, 0) /
    (movie.reviews.length || 1);

  return (
    <div className="movie">
      <h2>{movie.title}</h2>
      <p>
        Average Rating:{" "}
        {movie.reviews.length ? averageRating.toFixed(1) : "No ratings yet"}
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          placeholder="Rating (1-5)"
        />
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Your review"
        />
        <button type="submit">Submit Review</button>
      </form>

      <ul>
        {movie.reviews.map((review, idx) => (
          <li key={idx}>
            {review.rating}: {review.comment}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Movie;
