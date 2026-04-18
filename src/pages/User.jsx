import { useEffect, useState} from 'react';
import axios from 'axios';
import UserForm from "./UserFrom";

function User() {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () =>{
        const res =await axios.get("http://localhost:5000/api/users");
    setUsers(res.data);
};
useEffect(() => {
    fetchUsers();
},[]);

return(
    <div>
        <h1>Full Stack User App</h1>
        <UserForm fetchUsers={fetchUsers} />

        <ul>
            {users.map((user) => (
                <li key={user._id}>
                    {user.name} - {user.email} - {user.age}
</li>
            ))}
        </ul>
    </div>
);
}
export default User;