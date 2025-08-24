import React from 'react'

const getUsers = async (id) => {
  let data = await fetch(`http://localhost:3000/api/users/${id}`);
  data = await data.json();
  return data;
}


const page = async ({params}) => {
  const users = await getUsers(params.userId);
  return (
    <div>
      <h1>user detail</h1>
      {
        users.result.map((item)=>(
          <div key={item.id}>
            <h3>{item.id}</h3>
            <h3>{item.name}</h3>
            <h3>{item.age}</h3>
            <h3>{item.email}</h3>
          </div>
        ))
      }
      
    </div>
  )
}

export default page
