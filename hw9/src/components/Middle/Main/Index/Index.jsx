import React, {useMemo} from 'react';
import Post from "../Post/Post";

const Index = ({posts, setPage}) => {

    const sortedPosts = useMemo(() => {
        if (!posts)
            return []
        return [...posts].sort((a, b) => b.id - a.id)
    }, [posts])

    return (
        <div>
            {sortedPosts.map((post) =>
                <Post post={post} key={post.id} shortened={true} setPage={setPage}/>
            )}
        </div>
    );
};

export default Index;