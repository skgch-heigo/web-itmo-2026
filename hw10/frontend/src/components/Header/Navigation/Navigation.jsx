import React from 'react';
import {useNavigate} from "react-router-dom";

const Navigation = ({login}) => {

    const router = useNavigate()

    return (
        <nav>
            <ul>
                <li>
                    <a href="/" onClick={(event) => {
                        event.preventDefault()
                        router("/")
                    }}>Home</a>
                </li>
                <li><a href="/users" onClick={(event) => {
                    event.preventDefault()
                    router("/users")
                }}>Users</a></li>
                {login
                    ?
                    <li>
                        <a href="/writePost" onClick={(event)=>{
                            router("/writePost")
                            event.preventDefault()
                        }}>
                            Write Post
                        </a>
                    </li>
                    : null
                }
            </ul>
        </nav>
    );
};

export default Navigation;