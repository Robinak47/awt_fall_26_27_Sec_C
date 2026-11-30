import { useState } from "react"



export default function NameCard() {
    let [name, setName] = useState<string>("Mr. Tom")

    return (
        <>
            <p> Name: {name}</p>
            <button onClick={() => {
                setName("moew")
            }}> update Name</button>
        </>
    )
}