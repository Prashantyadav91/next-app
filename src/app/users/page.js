
import Link from "next/link";
import './../style.css'
import DeleteUser from "@/util/DeleteUser";

const getUsers = async () => {
  let data = await fetch('http://localhost:3000/api/users');
  data = await data.json();
  return data;
}


const page = async () => {
  const users = await getUsers();

  return (
    <div>
      <h1>User List</h1>
      {
        users.map((item) => (
          // eslint-disable-next-line react/jsx-key
          <div className="user-item">
            <span><Link href={`users/${item.id}`}>{item.name}</Link></span>
            <span><Link href={`users/${item.id}/update`}>Edit</Link></span>
            <DeleteUser id={item.id}/>
          </div>

        ))
      }
    </div>
  )
}

export default page
