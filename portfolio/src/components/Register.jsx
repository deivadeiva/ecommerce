import React from 'react'
import { Link } from 'react-router-dom'
import './Styles/Register.css'

const Register = () => {
    return (
        <div>
            <div className="register-container">
               
                <div className="register-content">
                    <h2 className='header'>Register</h2>
                    <form className='register-form'>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" placeholder="Enter your name" required />
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email" required />
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="Enter your password" required />
                        <button type="submit">Register</button>
                        <div className='login-link'>
                            <p>Already have an account? <Link to="/login">Login Here</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register
