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
      <div className="flex gap-4 mt-7">
        {dashboard.map((elem) => (
          <DashCard key={elem.what} value={elem.value} what={elem.what} />
        ))}
      </div>
      {/* <MovieCard /> */}
    </div>
  );
};

export default App;
