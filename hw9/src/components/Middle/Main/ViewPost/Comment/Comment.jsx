import React from 'react';

const Comment = ({comment}) => {
    return (
        <article>
            <div className="title">{comment.user.login}:</div>
            <div className="body">
                <p>{comment.text}</p>
            </div>
        </article>
    );
};

export default Comment;