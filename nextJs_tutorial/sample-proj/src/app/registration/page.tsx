"use client"
import { useState } from "react"

import axios from "axios";


export type FormData = {
    id: string,
    name: string,
    age: number,
    email: string,
    address: string,
    gender: string,
    isBangladeshi: boolean | null,
    role: string,
    password: string,


}

export type ErrorData =
    {
        id?: string,
        name?: string,
        age?: string,
        email?: string,
        address?: string,
        gender?: string,
        isBangladeshi?: string,
        role?: string,
        password?: string,
    }
export default function RegistrationPage() {

    let [formData, setFormData] = useState<FormData>(
        {
            id: "",
            name: "",
            age: 0,
            email: "",
            address: "",
            gender: "",
            isBangladeshi: null,
            role: "",
            password: "",
        }
    )

    let [errorData, setErrorData] = useState<ErrorData>({})

    let [successMsg, setSuccessMsg] = useState<string>("")
    let [errorMsg, setErrorMsg] = useState<string>("")

    let validation = () => {
        let errorObj: ErrorData = {}

        if (formData.id.trim().length == 0) {
            errorObj.id = "id requires"
        }
        else if (formData.id.trim().length < 5) {
            errorObj.id = "id cannot be less than 5 characters"
        }

        if (formData.name.trim().length == 0) {
            errorObj.name = "name requires"
        }
        else if (formData.name.trim().length < 5) {
            errorObj.name = "name cannot be less than 5 characters"
        }

        if (formData.age < 18 || formData.age > 90) {
            errorObj.age = "age cannot be less than 18 or grater than 90"
        }

        if (formData.gender.trim().length == 0) {
            errorObj.gender = "select one gender field"
        }

        if (formData.address.trim().length == 0) {
            errorObj.address = "address requires"
        }
        else if (formData.address.trim().length < 5) {
            errorObj.address = "address cannot be less than 5 characters"
        }

        if (formData.email.trim().length == 0) {
            errorObj.email = "email requires"
        }

        if (formData.isBangladeshi == null) {
            errorObj.isBangladeshi = "select either yes or no  field"
        }

        if (formData.role.trim().length == 0) {
            errorObj.role = "Role requires"
        }

        if (formData.password.trim().length == 0) {
            errorObj.password = "password requires"
        }

        else if (formData.password.trim().length < 8) {
            errorObj.password = "password should be at least 8 char long"
        }










        setErrorData(
            errorObj
        )

        return Object.keys(errorObj).length == 0
    }

    const print = () => {
        console.log(formData)
    }

    let fetchData = async () => {

        try {
            const response = await axios.post("http://localhost:4000/auth/registration", formData)
            setSuccessMsg(response.data)
        }
        catch (error: any) {

            console.log(error.response?.data?.message)
            setErrorMsg(error.response?.data?.message)

        }

    }

    return (
        <>
            <h1> Registration Page</h1>
            <div>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    if (validation() == true) {
                        fetchData()
                    }


                }
                }>
                    <label>
                        User Id:
                    </label>
                    <input className="border-2 border-solid" type="text" id="id" value={formData.id} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                id: e.target.value
                            }
                        )
                    }}></input><br></br>
                    <span className="text-red-600">
                        {(errorData.id) ? (<p> {errorData.id}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User Name:
                    </label>
                    <input className="border-2 border-solid my-2" type="text" id="name" value={formData.name} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                name: e.target.value
                            }
                        )
                    }}></input><br></br>
                    <span className="text-red-600">
                        {(errorData.name) ? (<p> {errorData.name}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User Age:
                    </label>
                    <input className="border-2 border-solid my-2" type="number" id="age" value={formData.age} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                age: Number(e.target.value)
                            }
                        )
                    }}></input><br></br>
                    <span className="text-red-600">
                        {(errorData.age) ? (<p> {errorData.age}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User email:
                    </label>
                    <input className="border-2 border-solid my-2" type="email" id="email" value={formData.email} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                email: e.target.value
                            }
                        )
                    }}></input><br></br>

                    <span className="text-red-600">
                        {(errorData.email) ? (<p> {errorData.email}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User address:
                    </label>
                    <input className="border-2 border-solid" type="text" id="address" value={formData.address} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                address: e.target.value
                            }
                        )
                    }}></input><br></br>
                    <span className="text-red-600">
                        {(errorData.address) ? (<p> {errorData.address}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User  Gender:
                    </label>
                    <input className="my-2" type="radio" id="maleRb" name="gender" value="male" checked={(formData.gender) === "male"} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                gender: e.target.value
                            }
                        )
                    }} />male

                    <input className="my-2" type="radio" id="femaleRb" name="gender" value="female" checked={(formData.gender) === "female"} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                gender: e.target.value
                            }
                        )
                    }} />female

                    <br></br>
                    <span className="text-red-600">
                        {(errorData.gender) ? (<p> {errorData.gender}</p>) : (<p></p>)}
                    </span><br></br>


                    <label>
                        Is Bangladeshi?:
                    </label>
                    <input className="my-2" type="radio" id="yesRb" name="bangladeshi" value="yes" checked={(formData.isBangladeshi == true) ? true : false} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                isBangladeshi: (e.target.value === "yes") ? true : false
                            }
                        )
                    }} />yes

                    <input className="my-2" type="radio" id="noRb" name="bangladeshi" value="no" checked={(formData.isBangladeshi == false) ? true : false} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                isBangladeshi: (e.target.value === "no") ? false : true
                            }
                        )
                    }} />No

                    <br></br>
                    <span className="text-red-600">
                        {(errorData.isBangladeshi) ? (<p> {errorData.isBangladeshi}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User Role
                    </label>

                    <select className="my-2 border-2" id="role" onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                role: e.target.value
                            }
                        )
                    }}>
                        <option value="">Select an Option</option>
                        <option value="admin"> Admin</option>
                        <option value="faculty">Faculty</option>
                        <option value="student">Student</option>

                    </select><br></br>
                    <span className="text-red-600">
                        {(errorData.role) ? (<p> {errorData.role}</p>) : (<p></p>)}
                    </span><br></br>

                    <label>
                        User Password:
                    </label>
                    <input className="border-2 border-solid" type="Password" id="password" value={formData.password} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                password: e.target.value
                            }
                        )
                    }}></input><br></br>
                    <span className="text-red-600">
                        {(errorData.password) ? (<p> {errorData.password}</p>) : (<p></p>)}
                    </span><br></br>

                    <input className="rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-black-700 hover:bg-green-50" type="submit"></input>
                    <input className="rounded-lg border border-red-600 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50" type="reset" onClick={
                        () => {
                            setFormData({


                                id: "",
                                name: "",
                                age: 0,
                                email: "",
                                address: "",
                                gender: "",
                                isBangladeshi: null,
                                role: "",
                                password: "",
                            })
                            setErrorData(
                                {}
                            )
                        }
                    }></input>


                </form>
            </div >
            <span className="text-red-600">{(errorMsg.length > 0) ? (<p>{errorMsg}</p>) : (<p></p>)}</span>
            <span className="border-2 bg-pink-100 w-100 h-10 text-green-500">{(successMsg.length > 0) ? (<p>{successMsg}</p>) : (<p></p>)}</span>

        </>
    )
}