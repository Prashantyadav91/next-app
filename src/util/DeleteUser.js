"use client"

export default function DeleteUser(props){
    const userId = props.id;
    const deleteUser = async()=>{
        let result = await fetch(`http://localhost:3000/api/users/${userId}`,{
            method: "DELETE"
        });
        result = await result.json();
        if(result.success){
            alert("User Deleted")
        }
        else{
            alert("Something went wrong")
        }
    }
    return(
        <div>
            <button onClick={deleteUser} >Delete</button>
        </div>
    )
}