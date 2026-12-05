import React, {useCallback, useRef, useState} from 'react';
import Section from "../../Aside/Section/Section";

const Users = ({users}) => {
    return (
        <div className="users datatable">
            <div className="caption">User</div>
            <table>
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Login</th>
                    <th>Name</th>
                </tr>
                </thead>
                <tbody>
                    {users.map((user) =>
                            <tr>
                                <td>{user.id}</td>
                                <td>{user.login}</td>
                                <td>{user.name}</td>
                            </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Users;