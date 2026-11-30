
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

const stu3: Student = {

    name: "Mr. Sam",
    id: "25-98932-3",
    cgpa: 3.00
}





export default function StudentList() {
    let stuArr: Student[] = [stu1, stu2, stu3]
    return (
        <>
            {
                stuArr.map((s, index) => (
                    <div key={index}>
                        <p>student Name: {s.name}</p>
                        <p>student Id: {s.id}</p>
                        <p>student Cgpa: {s.cgpa}</p>
                    </div>
                ))
            }
        </>

    )

}