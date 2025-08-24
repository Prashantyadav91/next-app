'use client'
import { useParams } from 'next/navigation';
import './../../../style.css'
import { useEffect, useState } from "react";

export default function page() {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [name, setName] = useState("");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [age, setAge] = useState("");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [email, setEmail] = useState("");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { userId } = useParams()


    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        getUserDetails();
    }, [])

    async function getUserDetails() {
        let data = await fetch(`http://localhost:3000/api/users/${userId}`);
        if (data.success) {
            setName(data.result?.name || "");
            setAge(data.result?.age || "");
            setEmail(data.result?.email || "");
        }
    }
    const updateUser = async (e) => {
        console.log(name, age, email);
        
        let result = await fetch(`http://localhost:3000/api/users/${userId}`, {
            method: "PUT",
            body: JSON.stringify({ name, age, email })
        });
        result = await result.json();
        console.log(result);
    }

    return (
        <div>
            <h1>Update user details</h1>
            <input type="text" value={name ?? ""} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" className="input-fields" />

            <input type="text" value={age ?? ""} onChange={(e) => setAge(e.target.value)} placeholder="Enter Age" className="input-fields" />

            <input type="text" value={email ?? ""} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" className="input-fields" />
            <button onClick={updateUser} className="btn">Update User</button>

        </div>
    )
}