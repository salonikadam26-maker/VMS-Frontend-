import {  useState } from "react";
import axios from "axios";

const UserForm =({ fetchUsers }) => {
    const [form,setForm] =useState({
        name:"",
        email:"",
        age:"",
    });

 const handleChange =(e) => {
    setForm({
        ...form,
        [e.target.name]: e.target.value,
    });
 };

 const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/users");
    fetchUsers();
 };

 return (
   <form onsubmit={handleSubmit}>
     <input name="name" placeholder="Name" onChange={handleChange} />
     <input name="email" placeholder="Email" onChange={handleChange} />
     <input name="age" placeholder="Age" onChange={handleChange} />
     <button type="submit">Add User</button>
   </form>
 );
}
export default UserForm;