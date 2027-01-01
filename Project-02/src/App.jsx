import React from "react";
import Navbar from "./components/Navbar.jsx";
import MovieCard from "./components/MovieCard.jsx";

const App = () => {
  return (
    <div className="p-10">
      <Navbar />
      <MovieCard />
    </div>
  );
};

export default App;
