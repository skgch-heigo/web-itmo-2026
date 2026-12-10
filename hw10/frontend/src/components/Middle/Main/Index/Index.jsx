import React, {useMemo} from 'react';
import Post from "../Post/Post";

const Index = ({posts}) => {

    const sortedPosts = useMemo(() => {
        if (!posts)
            return []
        return [...posts].sort((a, b) => new Date(b.creationTime) - new Date(a.creationTime))
    }, [posts])

    return (
        <div>
            {sortedPosts.map((post) =>
                <Post post={post} key={post.id} shortened={true}/>
            )}
        </div>
    );
};

export default Index;