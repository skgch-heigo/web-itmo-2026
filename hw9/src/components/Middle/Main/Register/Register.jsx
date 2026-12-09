import React, {useCallback, useRef, useState} from 'react';

const Register = ({users, setUser, setPage, registerUser}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const passwordInputRef = useRef(null)
    const passwordRepeatInputRef = useRef(null)
    const [error, setError] = useState(null)


    const onEnter = useCallback(() => {
        const login = loginInputRef.current.value
        const loginTrim = login.trim()
        const password = passwordInputRef.current.value
        const passwordRepeat = passwordRepeatInputRef.current.value
        const name = nameInputRef.current.value

        if (loginTrim.length === 0 || password.trim().length === 0 || name.trim().length === 0) {
            setError('Password, login or name could not be empty')

        } else if (users.find((user) => user.login === loginTrim)){
            setError("Login is already used")
        } else if (password !== passwordRepeat){
            setError("Passwords don't match")
        } else if (loginTrim.length < 3 || loginTrim.length > 16) {
            setError("Login should be at least 3 characters long and no longer than 16")
        } else if (!/^[a-z]+$/.test(loginTrim)) {
            setError("Login should only consist of Latin lowercase letters")
        } else if (name.trim().length > 32) {
            setError("Name should be no longer than 32")
        } else {
            registerUser({
                login: loginTrim,
                password: password.trim(),
                name: name.trim()
            })
            setPage('index')
        }
    }, [users, setPage, registerUser])

    return (
        <div className="register form-box">
            <div className="header">Enter</div>
            <div className="body">
                <form method="" action="" onSubmit={event => {
                    event.preventDefault()
                    onEnter()
                }}>
                    <input type="hidden" name="action" value="enter"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="password">Password</label>
                        </div>
                        <div className="value">
                            <input
                                name="password"
                                type="password"
                                ref={passwordInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="passwordRepeat">Password Again</label>
                        </div>
                        <div className="value">
                            <input
                                name="passwordRepeat"
                                type="password"
                                ref={passwordRepeatInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Enter"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;