"use client"
import axios from "axios"
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react"



export type LoginData = {
    id: string | null,
    password: string | null,
}
export default function LoginPage() {

    const router = useRouter()

    let [formData, setFormData] = useState<LoginData>({
        id: null,
        password: null
    })

    let [token, setToken] = useState<string>("")

    let submitData = async () => {
        try {
            const response = await axios.post("http://localhost:4000/auth/login", formData)
            localStorage.setItem("access_token", response.data)
            setToken(response.data)
        }
        catch (error) {
            console.log(error.response?.data?.message)
        }
    }

    useEffect(() => {

        async function getRole() {

            try {

                const res = await axios.get("http://localhost:4000/auth/me",
                    {
                        headers: {
                            Authorization: ` Bearer ${token}`

                        }
                    }

                )

                if (res.data.role == "admin") {
                    router.push("../admin/dashboard")
                }

            }

            catch (error) {
                console.log(error.response?.data?.message)
            }



        }
        getRole()
    }, [token])
    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault()
                submitData()

            }
            }>
                <label> Id</label>
                <input type="text" id="id" value={((typeof formData.id) === "string") ? (formData.id) : ("")} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            id: e.target.value
                        }
                    )
                }}></input><br></br>

                <label> Password</label>
                <input type="password" id="password" value={((typeof formData.password) === "string") ? (formData.password) : ("")} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            password: e.target.value
                        }
                    )
                }
                }></input><br></br>

                <input type="submit"></input>
            </form>
        </>
    )
}