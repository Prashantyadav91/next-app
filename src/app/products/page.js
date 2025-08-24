import DeleteProduct from "@/lib/DeleteProduct";
import Link from "next/link";

const getProducts = async () => {
    let data = await fetch("http://localhost:3000/api/products",{cache:"no-store"});
    data = await data.json();
    if (data.success) {
        return data.result;
    } else {
        return { success: false };
    }
}
export default async function Products() {

    const products =  await getProducts();
    console.log(products);
    return (
        <div>
            <h1>Product List</h1>
            <table border="1">
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Price</td>
                        <td>Company</td>
                        <td>Color</td>
                        <td>Category</td>
                        <td>Update</td>
                        <td>Delete</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((item) => (
                                <tr key={item}>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.company}</td>
                                <td>{item.color}</td>
                                <td>{item.category}</td>
                                <td><Link href={`/products/${item._id}`}>Edit</Link></td>
                                <td><DeleteProduct id={item._id} /></td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}