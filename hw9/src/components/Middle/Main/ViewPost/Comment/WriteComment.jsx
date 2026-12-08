import React, {useState, useEffect} from 'react';

const WriteComment = ({user, writeComment, post}) => {

    const [text, setText] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        setText('')
        setError('')
    }, [post.id])

    const handleSubmit = (event) => {
        event.preventDefault()
        if (text.trim().length === 0) {
            setError('Text cannot be empty')
            return
        }
        writeComment({
            user: user,
            text: text,
            postId: post.id
        })
        setText("")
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
                                value={text}
                                onChange={(e) => {
                                    setText(e.target.value)
                                    setError('')
                                }}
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