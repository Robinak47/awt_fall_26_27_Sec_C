import axios from "axios"
import { Post } from "../ssr/page"
import { cache } from "react"
import { cacheLife } from "next/cache"



export default async function SSR() {
    "use cache"
    cacheLife("max")
    const reponse = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts")
    const posts: Post[] = reponse.data
    return (<>

        {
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
        }
    </>)
}