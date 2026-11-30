import { useState } from "react"

type Student = {
    name: string,
    id: string,
    cgpa: number
}

const stu1: Student = {

    name: "Mr. Meow",
    id: "23-98999-2",
    cgpa: 4.00
}

const stu2: Student = {

    name: "Mr. Tom",
    id: "23-98932-3",
    cgpa: 2.00
}

export default function StudentCard() {

    let [stu, setStu] = useState<Student>(stu1)
    return (
        <div>
            <p>Student Name:{stu.name} </p>
            <p>Student Id: {stu.id}</p>
            <p>Student Cgpa:{stu.cgpa}</p>
            <button onClick={() => {
                setStu(stu2)
            }}>Change Student</button>
        </div>

    )
}