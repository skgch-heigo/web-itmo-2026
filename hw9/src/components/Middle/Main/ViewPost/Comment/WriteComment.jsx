import React, {useRef, useState} from 'react';
import post from "../../Post/Post";

const WriteComment = ({user, writeComment, post}) => {

    const textInputRef = useRef(null)
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const text = textInputRef.current.value
        if (text.trim().length === 0) {
            setError('Text cannot be empty')
            return
        }
        textInputRef.current.value = ""
        writeComment({
            user: user,
            text: text,
            postId: post.id
        })
    }

    return (
        <div className="form">
            <div className="header">Write Comment</div>
            <div className="body">
                <form method="post" action="" onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="writeComment"/>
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

export default WriteComment;