import React, {useEffect, useState} from 'react';
import Post from "../Post/Post";
import axios from "axios";
import {useParams} from "react-router-dom";


const ViewPost = () => {
    const {id} = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        axios.get(`/api/posts/${Number(id)}`)
            .then((response)=>{
                setPost(response.data)
            }).catch((error)=>{
            console.log(error)
        })
    }, [id]);

    return (
        <>{post
            ? <Post post={post} shortened={false}/>
            : <p>Пост не найден</p>}
        </>

    );
};

export default ViewPost;