import { useEffect, useState } from "react";
import AdminHome from "./AdminHome";
import Card from "./Card";
import Footer from "./Footer";
import Header from "./Header";
import LoginPage from "./LoginPage";
import MyButton from "./MyButton";
import NameCard from "./NameCard";
import StudentCard from "./StudentCard";
import StudentList from "./StudentList";
import axios from 'axios'

export type cardVal = {
    name: string,
    designation: string,
    organisation: string,
}

const obj1: cardVal =
{
    name: "Mr.Haung",
    designation: "CEO",
    organisation: "NVIDIA",
}

const obj2: cardVal =
{
    name: "Mr.Sam",
    designation: "CEO",
    organisation: "OPENAI",
}

type Post = {
    userId: number,
    id: number,
    title: string,
    body: string
}

export default function Home() {

    let [posts, setPosts] = useState<Post[]>([])
    useEffect(() => {

        async function callApi() {
            const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts")
            console.log(response)
            setPosts(response.data)
        }
        callApi()
    }, [])

    let isAdminLoggedIn: boolean = false;
    return (
        <>
            <Header />
            <Card obj={obj1}></Card>
            <Card obj={obj2}></Card >

            <MyButton></MyButton>

            <MyButton></MyButton>
            <NameCard></NameCard>

            <StudentCard></StudentCard>

            {
                (isAdminLoggedIn) ? (<AdminHome></AdminHome>) : (<LoginPage></LoginPage>)
            }

            <StudentList></StudentList>

            {
                posts.map((p, index) => (
                    <div className="myPostCard" key={index}>
                        <p> userId: {p.userId}</p>
                        <p> Id: {p.id}</p>
                        <p> Title: {p.title}</p>
                        <p> Body: {p.body}</p>
                    </div>
                ))
            }


            <Footer></Footer>
        </>
    )
}