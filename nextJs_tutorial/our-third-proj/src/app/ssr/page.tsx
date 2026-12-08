import axios from "axios"


export type Post =
    {
        userId: number,
        id: number,
        title: string,
        body: string
    }

export const instant = false;
export default async function SSR() {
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