"use client"

import { useRouter } from "next/navigation";

const DeleteProduct = (props) => {
    const router = useRouter();
    const deleteProduct = async()=>{
        let productId = props.id;
        let res = await fetch(`http://localhost:3000/api/products/${productId}`,{
            method:"DELETE"
        })
        res = await res.json();
        if(res.success){
            alert("Product Deleted Successfully");
            router.push("/products");
        }
        else{
            alert("Error in deleting product");
        }
    }

  return (
    <div>
      <button onClick={deleteProduct}>X</button>
    </div>
  )
}

export default DeleteProduct
