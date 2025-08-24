"use client"
import { useState } from "react";
import "./../style.css"

export default function Page(){
    const [name,setName]=useState("");
    const [price,setPrice]=useState("");
    const [company,setCompany]=useState("");
    const [color,setColor]=useState("");
    const [category,setCategory]=useState("");

    const addProduct=async()=>{
        console.log({name,price,company,color,category});
        const res = await fetch("http://localhost:3000/api/products",{
            method:"POST",
            body:JSON.stringify({name,price,company,color,category}),
        })
        const data = await res.json();
        if(data.success){
            alert("Product added")
        }
    }

    return(
        <div>
            <h1>Add product</h1>

            <input 
            type="text" 
            value={name} 
            onChange={(e)=>setName(e.target.value)}
            className="input-fields" 
            placeholder="Product Name"/>

            <input 
            type="text" 
            value={price} 
            onChange={(e)=>setPrice(e.target.value)} 
            className="input-fields"  
            placeholder="Product Price"/>

            <input type="text" 
            value={company} 
            onChange={(e)=>setCompany(e.target.value)} 
            className="input-fields" 
            placeholder="Product Company"/>

            <input 
            type="text" 
            value={color} 
            onChange={(e)=>setColor(e.target.value)} 
            className="input-fields" 
            placeholder="Product Color"/>

            <input 
            type="text" 
            value={category} 
            onChange={(e)=>setCategory(e.target.value)} 
            className="input-fields" 
            placeholder="Product Category"/>

            <button onClick={addProduct} className="btn" >Add Product</button>
        </div>
    )
}