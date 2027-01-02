import React from "react";

const DashCard = ({ value, what }) => {
  return (
    <div className="w-full min-w-0 flex flex-col gap-1 bg-white/45 rounded-2xl py-3 px-5">
      <i className="fa-solid fa-clapperboard text-xl py-1"></i>
      <h2 className="text-3xl font-bold">{value}</h2>
      <p className="text-white/75">{what}</p>
    </div>
  );
};

export default DashCard;
