import React, {useMemo} from 'react';
import Post from "../Post/Post";
import WriteComment from "./Comment/WriteComment";
import Comment from "./Comment/Comment";

const ViewPost = ({post, setPage, comments, writeComment, user}) => {

    const sortedComments = useMemo(() => {
        if (!comments)
            return []
        return comments.filter((c) => c.postId === post.id)
            .sort((a, b) => b.id - a.id)
    }, [comments, post])

    return (
        <>
            <Post post={post} shortened={false} key={post.id} setPage={setPage}/>
            <h1>Comments</h1>
        {sortedComments.map((comment) =>
            <Comment comment={comment} key={comment.id}/>
        )}
            {user ?
                <WriteComment user={user} writeComment={writeComment} post={post}/>
            :
            null}
        </>
    );
};

export default ViewPost;