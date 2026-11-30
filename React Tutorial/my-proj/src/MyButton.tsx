import { useEffect, useState } from "react"


export default function MyButton() {

    let [count, setCount] = useState<number>(0)
    useEffect(() => {
        console.log(`count updated: ${count}`)
    })

    function updateCount() {
        setCount(count++);
    }
    return (
        <button onClick={updateCount}> click me {count}</button>
    )
}