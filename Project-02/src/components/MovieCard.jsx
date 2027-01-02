import React from "react";

const MovieCard = ({ image, title, genre, rating, del, id }) => {
  return (
    <div className="bg-white/25 flex flex-col rounded-2xl overflow-hidden">
      <div className="w-full overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt="movie poster"
          className="h-full w-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
        ></img>
      </div>
      <div className="p-3">
        <h3 className="text-3xl font-semibold mb-2">{title}</h3>
        <p className="text-white/75">{genre}</p>
        <div className="flex justify-between mt-2 font-semibold">
          <h6 className="text-yellow-400 text-l">
            <i className="fa-solid fa-star text-xs mr-1.5"></i>
            {rating}
          </h6>
          <button
            onClick={() => {
              del(id);
            }}
          >
            <i className="fa-regular fa-trash-can text-red-600"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
