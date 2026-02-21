"use client"

import React from 'react'
import "./page.css";
import { useState, useActionState } from "react";
import { login, register } from './auth/auth';

function Login() {
    const [showLogin, setShowLogin] = useState(true);
    const [loginState, loginAction, isLoginPending] = useActionState(login, undefined);
    const [registerState, registerAction, isRegisterPending] = useActionState(register, undefined);

    return (
        <div className="container">
            <div className="box">
                <div className="toggle">
                    <button className={showLogin ? "toggle-btn active" : "toggle-btn"} id="login-btn"
                        onClick={() => {
                            setShowLogin(true);
                        }
                        }>Login</button>

                    <button className={showLogin ? "toggle-btn" : "toggle-btn active"} id="register-btn"
                        onClick={() => setShowLogin(false)}>Register</button>
                </div>
                <div className="form-wrapper">
                    {showLogin ? (
                        <form action={loginAction} id="login-form">
                            <input type="email" name="email" placeholder="Email" required
                                defaultValue={loginState?.email} />
                            {isLoginPending ? "Loading..." :
                                loginState != null && (
                                    <p className="error">
                                        {loginState.errors.filter(el => el.path[0].includes('email')).map((el) => (
                                            el.message
                                        ))} </p>
                                )}
                            <input type="password" name="password" placeholder="Password" required />
                            {isLoginPending ? "Loading..." :
                                loginState != null && (
                                    <div className="error">
                                        <ul>
                                            {loginState.errors
                                                .filter(el => el.path[0].includes('password')).map((el, index: number) => (
                                                    <li key={index}>
                                                        {el.message}
                                                    </li>
                                                ))}
                                        </ul>
                                    </div>
                                )}
                            <button type="submit" className="submit-btn">Login</button>
                        </form>
                    ) : (
                        <form action={registerAction} id="register-form">
                            <input type="email" name="email" placeholder="Email" defaultValue={registerState?.email} />
                            {isRegisterPending ? "Loading..." :
                                registerState != null && (
                                    <p className="error">
                                        {registerState.errors.filter(el => el.path[0].includes('email')).map((el) => (
                                            el.message
                                        ))} </p>
                                )}
                            <input type="password" name="password" placeholder="Password" />
                            {isRegisterPending ? "Loading..." :
                                registerState != null && (
                                    <div className="error">
                                        <ul>
                                            {registerState.errors
                                                .filter(el => el.path[0].includes('password')).map((el, index: number) => (
                                                    <li key={index}>
                                                        {el.message}
                                                    </li>
                                                ))}
                                        </ul>
                                    </div>
                                )}
                            <input type="password" name="confirmPassword" placeholder="Confirm Password" />
                            {isRegisterPending ? "Loading..." :
                                registerState != null && (
                                    <p className="error">
                                        {registerState.errors.filter(el => el.path[0].includes('confirmPassword')).map((el) => (
                                            el.message
                                        ))} </p>
                                )}
                            <button type="submit" className="submit-btn">Register</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Login
