import React from "react";

const Navbar = () => {
  return (
    <div>
      <div className="flex justify-between">
        <div className="flex gap-3">
          <i className="fa-solid fa-clapperboard text-2xl py-1"></i>
          <h5 className="text-2xl">CineWatch</h5>
        </div>
        <div>
          <h6 className="bg-green-900/90 outline-green-500 text-green-500 text-l font-semibold rounded-2xl px-2 py-1">
            My Collection
          </h6>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
