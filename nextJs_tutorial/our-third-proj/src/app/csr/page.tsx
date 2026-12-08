"use client"

import { useEffect, useState } from "react"
import { Post } from "../ssr/page";
import axios from "axios";


export default function CSR() {
    let [clickTracker, setClickTracker] = useState<number>(0);
    let [posts, setPosts] = useState<Post[]>([])
    let [loading, setLoading] = useState<boolean>(false)

    function updateClick() {
        setClickTracker(clickTracker++)
        setLoading(true);
    }

    useEffect(() => {
        async function loadData() {
            const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts");
            setPosts(response.data)
        }

        loadData()
    }, [])
    return (
        <>

            <button onClick={updateClick}> click me to load data</button>
            {
                (loading == true) ? (
                    posts.map((p, index) => (
                        <div key={index}>
                            <p>
                                userId: {p.userId}
                            </p>

                            <p>
                                Id: {p.id}
                            </p>

                            <p>
                                Title: {p.title}
                            </p>

                            <p>
                                body: {p.body}
                            </p>
                        </div>
                    ))
                ) : (<p> No Data to Show</p>)
            }
        </>
    )
}