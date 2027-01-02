import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import MovieCard from "./components/MovieCard.jsx";
import DashCard from "./components/DashCard.jsx";

const App = () => {
  let [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi",
      rating: 8.8,
      watched: true,
      image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    },
    {
      id: 2,
      title: "Titanic",
      genre: "Romance",
      rating: 7.9,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    },
    {
      id: 3,
      title: "The Dark Knight",
      genre: "Action",
      rating: 9.0,
      watched: true,
      image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    },
    {
      id: 4,
      title: "Avatar",
      genre: "Fantasy",
      rating: 7.9,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    },
    {
      id: 5,
      title: "Interstellar",
      genre: "Adventure",
      rating: 8.7,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      id: 11,
      title: "The Shawshank Redemption",
      genre: "Drama",
      rating: 9.3,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    },
    {
      id: 12,
      title: "Forrest Gump",
      genre: "Drama",
      rating: 8.8,
      watched: true,
      image: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    },
    {
      id: 13,
      title: "Gladiator",
      genre: "Action",
      rating: 8.5,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    },
    {
      id: 14,
      title: "The Matrix",
      genre: "Sci-Fi",
      rating: 8.7,
      watched: true,
      image: "https://image.tmdb.org/t/p/w500/p96dm7sCMn4VYAStA6siNz30G1r.jpg",
    },
    {
      id: 15,
      title: "Whiplash",
      genre: "Drama",
      rating: 8.5,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    },
    {
      id: 16,
      title: "The Wolf of Wall Street",
      genre: "Biography",
      rating: 8.2,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/pWHf4khOloNVfCxscsXFj3jj6gP.jpg",
    },
    {
      id: 17,
      title: "Parasite",
      genre: "Thriller",
      rating: 8.5,
      watched: true,
      image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    },
    {
      id: 18,
      title: "Coco",
      genre: "Animation",
      rating: 8.4,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    },
    {
      id: 19,
      title: "Dune: Part Two",
      genre: "Sci-Fi",
      rating: 8.5,
      watched: false,
      image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    },
    {
      id: 20,
      title: "Top Gun: Maverick",
      genre: "Action",
      rating: 8.2,
      watched: true,
      image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    },
  ]);

  let dashboard = [
    {
      value: movies.length,
      what: "Total Movies",
    },
    {
      value: movies.filter((elem) => elem.watched === true).length,
      what: "Watched",
    },
    {
      value: movies.filter((elem) => elem.rating >= 8.5).length,
      what: "IMDb Rating : 8.5+",
    },
  ];

  let del = (id) => {
    let newMovieList = movies.filter((elem) => elem.id !== id);
    setMovies(newMovieList);
  };

  return (
    <div className="p-10">
      <Navbar />
      <div className="flex mt-3">
        <h1 className="text-3xl font-bold">My Movie Watchlist</h1>
        <i className="fa-solid fa-clapperboard text-2xl py-2 pl-4"></i>
      </div>
      <h3 className="mt-2 text-white/75 font-semibold">
        Your Personal Collection Of Movies
      </h3>
      <div className="flex gap-4 mt-6">
        {dashboard.map((elem) => (
          <DashCard key={elem.what} value={elem.value} what={elem.what} />
        ))}
      </div>
      <div className="flex justify-between mt-3">
        <h2 className="text-3xl font-semibold">Your Movies</h2>
        <input
          className="border-2 py-1 px-3 w-80 text-white/45 rounded-xl text-xl"
          type="text"
          placeholder="Search Here"
        ></input>
      </div>
      <div className="w-full grid grid-cols-4 auto-rows-fr gap-6 items-stretch mt-6">
        {movies.length === 0 ? (
          <h1 className="w-200 text-4xl text-red-500 font-extrabold">
            No Movies Available
          </h1>
        ) : (
          movies.map((elem) => (
            <MovieCard
              key={elem.id}
              id={elem.id}
              title={elem.title}
              genre={elem.genre}
              rating={elem.rating}
              image={elem.image}
              del={del}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default App;
