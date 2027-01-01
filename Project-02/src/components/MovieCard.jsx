import React from "react";

const MovieCard = () => {
  return (
    <div className="bg-green-900 flex flex-col w-70">
      <div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxL8hemJjFbltd06RcHhn3e1WEdwMkI22Tc-r9DBVOaBuUAzOGZFlVcE6x&s=10"
          alt="movie poster"
        ></img>
      </div>
      <div className="p-3">
        <h3>Movie Name</h3>
        <p>Genre</p>
        <h6>Rating</h6>
      </div>
    </div>
  );
};

export default MovieCard;
