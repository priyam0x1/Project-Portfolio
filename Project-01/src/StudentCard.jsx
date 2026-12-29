import React from "react";

const StudentCard = () => {
  return (
    <div className="flex justify-between w-160">
      <div className="flex gap-2">
        <div className="w-8 h-8">
          <img
            className="rounded-[50%] w-full h-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpxxt-DszjR-Q9C7NEbXBMwUwSxo-GmE1W_LlJeI3TdA&s=10"
            alt="student_image"
          ></img>
        </div>
        <div>
          <h1 className="text-[11px] font-sans font-semibold">
            Priyam Pratim Baishya
          </h1>
          <div className="flex gap-1">
            <p className="text-[9px] font-sans font-light">Age: 24</p>
            <p className="text-[9px] font-sans font-light">• Course</p>
          </div>
        </div>
      </div>
      <div>
        <button className="text-xs text-red-600/90 bg-red-900/80 px-2 rounded">
          Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
