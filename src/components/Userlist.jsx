import { useState, useEffect } from "react";

const Userlist=()=> {
    const[users,setUsers] = useState([]);
    const [loading, setloading] = useState(true);
    const [error, setError] = useState([null]);
    

    const getUsers =async () => {
     try{
    const response= await fetch("https://jsonplaceholder.typicode.com/users",);
    const data = await response.json();
    setUsers(data);

   }catch(err){
        setError("Failed to load data");
}finally{

}
    setloading(false);
            
        
    
            
     //const response= await fetch("https://jsonplaceholder.typicode.com/users",)
    //const data = await response.json();
    //setUsers(data);
    //setloading(false);
        
};
useEffect(()=>{
   setTimeout(() => {
   getUsers();
   }, 3000);
},[]);

return (

        <div>
            {loading ? <h1>Loading....</h1> : ""}
            <h1>User List</h1>
            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            
            ))}
        </div>
        );
    }  

export default Userlist;
