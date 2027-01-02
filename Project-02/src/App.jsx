import React from "react";
import Navbar from "./components/Navbar.jsx";
import MovieCard from "./components/MovieCard.jsx";
import DashCard from "./components/DashCard.jsx";

const App = () => {
  let dashboard = [
    {
      value: 5,
      what: "Total Movies",
    },
    {
      value: 2,
      what: "Watched",
    },
    {
      value: 3,
      what: "Family Friendly",
    },
  ];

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
      {/* <MovieCard /> */}
    </div>
  );
};

export default App;
