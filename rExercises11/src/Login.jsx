
import { useState } from "react";

function Login() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const login = () => {
        setIsLoggedIn(true);
    };

    const logout = () => {
        setIsLoggedIn(false);
    };

    return (
        <div>
            {isLoggedIn ? (
                <div>
                    <h1>Welcome back</h1>
                    <button onClick={logout}>Logout</button>
                </div>
            ) : (
                <div>
                    <h1>Login</h1>

                    <label>Username</label>
                    <input
                        type="text"
                    />

                    <br />

                    <label>Password</label>
                    <input type="password" />

                    <br />

                    <button onClick={login}>Login</button>
                </div>
            )}
        </div>
    );
}

export default Login;
