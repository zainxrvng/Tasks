import React from 'react'
import StudentCard from './StudentCard';

export default function Student() {

const student = [
  {
    id: 2,
    name: "zain",
    roll: 1234,
    batch: 16,
    favlang: "java",
  },
  { id: 909, 
    name: "john", roll: 12356, batch: 13, favlang: "php", },
  {
    id: 200,
    name: "luke",
    roll: 909,
    batch: 14,
    favlang: "java",
  },
  {
    id: 100,
    name: "James",
    roll: 1224,
    batch: 15,
    favlang: "phy",
  },
];

  return (
    <div>
      {student.map((stu) => (
        <StudentCard
          id={stu.id}
          name={stu.name}
          roll={stu.roll}
          batch={stu.batch}
          favlang={stu.favlang}
        />
      ))}
    </div>
  );
}
