import React, {useRef, useState} from 'react';
import axios from "axios";
import {useNavigate} from "react-router-dom";

const WritePost = ({fetchPosts}) => {

    const titleInputRef = useRef(null)
    const textInputRef = useRef(null)
    const [error, setError] = useState('')

    const router = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault()
        const title = titleInputRef.current.value.trim()
        const text = textInputRef.current.value.trim()
        if (title.length === 0 || text.length === 0) {
            setError('Title or text can not be empty')
            return
        }
        axios.post("/api/posts",
            {title: title, text: text}, {headers:
                    {Authorization: `Bearer ${localStorage.getItem('jwt')}`}
            }).then((response)=>{
                    fetchPosts();
                    router("/");
        }).catch((error)=>{
            setError(error.response.data)
        })
    }

    return (
        <div className="form">
            <div className="header">Write Post</div>
            <div className="body">
                <form method="post" action="" onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="writePost"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="title">Title</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="title"
                                name="title"
                                ref={titleInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="text">Text</label>
                        </div>
                        <div className="value">
                            <textarea
                                id="text"
                                name="text"
                                ref={textInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="button-field">
                        <input type="submit" value="Write"/>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                </form>
            </div>
        </div>
    );
};

export default WritePost;