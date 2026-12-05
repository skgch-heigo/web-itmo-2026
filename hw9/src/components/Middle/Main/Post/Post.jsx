import React from 'react';
import voteup from "../../../../assets/img/voteup.png";
import votedown from "../../../../assets/img/votedown.png";
import datePic from "../../../../assets/img/date_16x16.png";
import commentsPic from "../../../../assets/img/comments_16x16.png";

const Post = ({post, shortened, setPage}) => {
    return (
        <article>
            <div className="title" onClick={(event) => {
                event.preventDefault()
                setPage('post_' + post.id)
            }}>{post.title}</div>
            <div className="information">Post #{post.id}</div>
            <div className="body">
                <p>{shortened && post.text.length > 350 ? post.text.slice(0, 350) + "..." : post.text}</p>
            </div>
            <div className="footer">
                <div className="left">
                    <img src={voteup} title="Vote Up" alt="Vote Up"/>
                    <span className="positive-score">+0</span>
                    <img src={votedown} title="Vote Down" alt="Vote Down"/>
                </div>
                <div className="right">
                    <img src={datePic} title="Publish Time" alt="Publish Time"/>
                    <img src={commentsPic} title="Comments" alt="Comments"/>
                    <a href="#">{post.comments}</a>
                </div>
            </div>
        </article>
    );
};

export default Post;