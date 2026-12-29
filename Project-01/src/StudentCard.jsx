import React from "react";

const StudentCard = ({ student, del }) => {
  return (
    <div className="flex justify-between w-160 mb-3">
      <div className="flex gap-2">
        <div className="w-8 h-8 overflow-hidden">
          <img
            className="rounded-[50%] w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
            src={student.image}
            alt="student_image"
          ></img>
        </div>
        <div>
          <h1 className="text-[11px] font-sans font-semibold">
            {student.name}
          </h1>
          <div className="flex gap-1">
            <p className="text-[9px] font-sans font-light">
              Age: {student.age}
            </p>
            <p className="text-[9px] font-sans font-light">
              • {student.course}
            </p>
          </div>
        </div>
      </div>
      <div>
        <button
          onClick={() => {
            del(student.id);
          }}
          className="text-xs text-red-600/90 bg-red-900/80 px-2 rounded object-cover transition-transform duration-300 ease-in-out hover:scale-110"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
