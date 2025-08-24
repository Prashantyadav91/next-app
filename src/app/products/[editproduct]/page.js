"use client"
import { useEffect, useState } from "react";
import "./../../style.css"

export default function Page(props){
    const [name,setName]=useState("");
    const [price,setPrice]=useState("");
    const [company,setCompany]=useState("");
    const [color,setColor]=useState("");
    const [category,setCategory]=useState("");

    useEffect(()=>{
        getProductDetails();        
    },[])

    const getProductDetails = async()=>{
        let productId = props.params.editproduct;
        let productData = await fetch(`http://localhost:3000/api/products/${productId}`);
        productData = await productData.json();
        if(productData.success){
            let result = productData.result;
            setName(result.name);
            setPrice(result.price);
            setCompany(result.company);
            setColor(result.color);
            setCategory(result.category);
        }
    }
    const updateProduct = async()=>{
       let productId = props.params.editproduct;
       let productData = await fetch(`http://localhost:3000/api/products/${productId}`,{
        method:"PUT",
        body:JSON.stringify({name,price,company,color,category})
       });
        productData = await productData.json();
        if(productData.success){
            alert("Product Updated Successfully");
        }
        else{
            alert("Error in updating product");
        }
    }

    return(
        <div>
            <h1>Update Product</h1>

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

            <button onClick={updateProduct} className="btn" >Update Product</button>
        </div>
    )
}