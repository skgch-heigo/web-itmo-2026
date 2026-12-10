import {useEffect, useMemo, useState} from "react";
import axios from "axios";

const Users = () => {

    const [users, setUsers] = useState(null)

    useEffect(() => {
        axios.get("/api/users").then((response)=>{
            setUsers(response.data)
        }).catch((error)=>{
            console.log(error)
        })
    }, []);

    const sortedUsers = useMemo(() => {
        if (!users)
            return []
        return [...users].sort((a, b) => a.id - b.id)
    }, [users])

    return (
        <div className="users datatable">
            <div className="caption">User</div>
            <table>
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Login</th>
                    <th>Creation Time</th>
                </tr>
                </thead>
                <tbody>
                    {sortedUsers.map((user) =>
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.login}</td>
                                <td>{new Date(user.creationTime).toLocaleString("ru-RU", {
                                    dateStyle: "short", timeStyle: "short"})}</td>
                            </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Users;