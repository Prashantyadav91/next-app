"use client";
import styles from "./page.module.css";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState();

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData()
    data.set('file', file)
    let res = await fetch('/api/uploadimage', {
      method: 'POST',
      body: data
    }).then(()=>console.log('file uploaded'))
  
  }

  return (
    <main>
      <Link href="/addproduct">Add Product</Link>
      <Link href="/products">Product List</Link>
      <h1>Upload file</h1>
      <form onSubmit={onSubmit}>
        <input
          type="file"
          name="file"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit">Upload</button>
      </form>
    </main>
  );
}
