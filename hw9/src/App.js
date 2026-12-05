import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Register from "./components/Middle/Main/Register/Register";
import Users from "./components/Middle/Main/Users/Users";
import ViewPost from "./components/Middle/Main/ViewPost/ViewPost";

function App({usersData, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [users, setUsers] = useState(usersData)
    const [comments, setComments] = useState([])

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(Math.max(...posts.map((post) => post.id)) + 1, 1)
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const registerUser = useCallback((userNow) => {
        setUsers((users) => {
            const maxId = Math.max(...users.map((userNow) => userNow.id)) + 1
            const userNew = {...userNow, id: maxId}
            setUser(userNew)
            return [...users, userNew]
        })
    }, [])

    const writeComment = useCallback((comment) => {
        setComments((comments) => {
            const maxId = Math.max(Math.max(...comments.map((comment) => comment.id)) + 1, 1)
            return [...comments, {...comment, id: maxId}]
        })
        setPosts((posts) => posts.map(p =>
            p.id === comment.postId
                ? {...p, comments: p.comments + 1}
                : p
        ))
    }, [])

    const getPage = useCallback((page) => {
        if (page.startsWith('post_')) {
            const id = Number(page.slice(5))
            const post = posts.find((p) => p.id === id)
            return <ViewPost post={post} setPage={setPage} user={user} comments={comments} writeComment={writeComment} />
        }
        switch (page) {
            case 'index':
                return (<Index posts={posts} setPage={setPage}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} setUser={setUser} setPage={setPage} registerUser={registerUser}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'users':
                return (<Users users={users}/>)
        }
    }, [users, posts, user, comments])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                setPage={setPage}
            />
            <Footer postsNum={posts.length} usersNum={users.length}/>
        </div>
    );
}

export default App;
