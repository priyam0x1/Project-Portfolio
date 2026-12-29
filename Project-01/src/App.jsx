import React from "react";
import StudentCard from "./StudentCard";

const App = () => {
  let students = [
    {
      id: 1,
      name: "Rahul Sharma",
      age: 21,
      course: "React JS",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 2,
      name: "Priya Verma",
      age: 22,
      course: "JavaScript",
      image: "https://i.pravatar.cc/150?img=47",
    },
    {
      id: 3,
      name: "Amit Kumar",
      age: 20,
      course: "Python",
      image: "https://i.pravatar.cc/150?img=13",
    },
    {
      id: 4,
      name: "Sneha Das",
      age: 23,
      course: "UI/UX Design",
      image: "https://i.pravatar.cc/150?img=44",
    },
    {
      id: 5,
      name: "Arjun Patel",
      age: 21,
      course: "Node.js",
      image: "https://i.pravatar.cc/150?img=14",
    },
    {
      id: 6,
      name: "Ananya Singh",
      age: 22,
      course: "Full Stack Development",
      image: "https://i.pravatar.cc/150?img=45",
    },
    {
      id: 7,
      name: "Rohan Gupta",
      age: 24,
      course: "Java",
      image: "https://i.pravatar.cc/150?img=15",
    },
    {
      id: 8,
      name: "Neha Agarwal",
      age: 20,
      course: "HTML & CSS",
      image: "https://i.pravatar.cc/150?img=48",
    },
    {
      id: 9,
      name: "Vikash Yadav",
      age: 23,
      course: "MongoDB",
      image: "https://i.pravatar.cc/150?img=16",
    },
    {
      id: 10,
      name: "Kavya Roy",
      age: 21,
      course: "React JS",
      image: "https://i.pravatar.cc/150?img=49",
    },
  ];

  return (
    <div className="p-2 m-[10px] rounded outline-2 outline-white/25">
      <h1 className="text-xl font-semibold">Student Management</h1>
      <p className="text-xs opacity-75 mb-4">
        Total Student : {students.length}
      </p>
      <div className="w-60">
        <StudentCard />
      </div>
    </div>
  );
};

export default App;
