import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useEffect, useState} from "react";
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import Application from "./Application";
import axios from "axios";
import Users from "./components/Middle/Main/Users/Users";
import NotFound from "./components/Middle/Main/NotFound/NotFound";
import ViewPost from "./components/Middle/Main/ViewPost/ViewPost";
import Register from "./components/Middle/Main/Register/Register";
import WritePost from "./components/Middle/Main/WritePost/WritePost";


function App() {

    const [login, setLogin] = useState(null)
    useEffect(() => {
        if (localStorage.getItem("jwt")){
            axios.get("/api/jwt", {
                params: {
                    jwt: localStorage.getItem("jwt")
                }
            }).then((response)=>{
                localStorage.setItem("login", response.data.login);
                setLogin(response.data.login)
            }).catch((error)=>{
                console.log(error)
            })
        }
    }, []);

    const [posts, setPosts] = useState(null)

    const fetchPosts = useCallback(async () => {
        axios.get("/api/posts").then((response)=>{
            setPosts(response.data)
        }).catch((error)=>{
            console.log(error)
        })
    }, [])

    useEffect(() => { fetchPosts().then(r => {}) }, [fetchPosts])

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route
                        index={true}
                        element={<Application posts={posts} setLogin={setLogin} login={login} page={<Index posts={posts}/>}/>}
                    />
                    <Route
                        exact path={'/enter'}
                        element={<Application posts={posts} setLogin={setLogin} login={login} page={<Enter setLogin={setLogin}/>}/>}
                    />
                    <Route
                        exact path={'/register'}
                        element={<Application posts={posts} setLogin={setLogin} login={login} page={<Register setLogin={setLogin}/>}/>}
                    />
                    <Route
                        exact path={'/writePost'}
                        element={<Application posts={posts} setLogin={setLogin} login={login} page={<WritePost fetchPosts={fetchPosts}/>}/>}
                    />
                    <Route
                        exact path={'/posts/:id'}
                        element={<Application posts={posts} setLogin={setLogin} login={login} page={<ViewPost/>}/>}
                    />
                    <Route
                        exact path={'/users'}
                        element={
                            login
                                ? <Application setLogin={setLogin} posts={posts} login={login} page={<Users/>}/>
                                : <Navigate to="/enter" replace />}
                    />
                    <Route
                        exact path="/404"
                        element={<Application setLogin={setLogin} posts={posts} page={<NotFound/>}/>}
                    />
                    <Route path="*" element={<Navigate to="/404" replace />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
