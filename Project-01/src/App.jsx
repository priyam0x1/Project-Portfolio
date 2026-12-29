import React, { useState } from "react";
import StudentCard from "./StudentCard";

const App = () => {
  let [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      age: 21,
      course: "React JS",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Priya Verma",
      age: 22,
      course: "JavaScript",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Amit Kumar",
      age: 20,
      course: "Python",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 4,
      name: "Sneha Das",
      age: 23,
      course: "UI/UX Design",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 5,
      name: "Arjun Patel",
      age: 21,
      course: "Node.js",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
    },
    {
      id: 6,
      name: "Ananya Singh",
      age: 22,
      course: "Full Stack Development",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 7,
      name: "Rohan Gupta",
      age: 24,
      course: "Java",
      image: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      id: 8,
      name: "Neha Agarwal",
      age: 20,
      course: "HTML & CSS",
      image: "https://randomuser.me/api/portraits/women/23.jpg",
    },
    {
      id: 9,
      name: "Vikash Yadav",
      age: 23,
      course: "MongoDB",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
    },
    {
      id: 10,
      name: "Kavya Roy",
      age: 21,
      course: "React JS",
      image: "https://randomuser.me/api/portraits/women/29.jpg",
    },
  ]);

  const delFunction = (id) => {
    // let student = students.filter((elem) => elem.id !== id);
    setStudents(students.filter((elem) => elem.id !== id));
  };
  return (
    <div className="p-2 m-[10px] rounded outline-2 outline-white/25">
      <h1 className="text-xl font-semibold">Student Management</h1>
      <p className="text-xs opacity-75 mb-4">
        Total Student : {students.length}
      </p>
      <div className="w-60">
        {students.length === 0 ? (
          <h1 className="text-red-500 font-semibold">No Students Avaiable</h1>
        ) : (
          students.map((elem) => (
            <StudentCard key={elem.id} student={elem} del={delFunction} />
          ))
        )}
        {/* {students.map((elem) => (
          <StudentCard key={elem.id} student={elem} del={delFunction} />
        ))} */}
      </div>
    </div>
  );
};

export default App;
