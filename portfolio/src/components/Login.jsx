import React from 'react'
import './Styles/Login.css'
import { Link } from 'react-router-dom'
import Register from './Register'
 

const Login = () => {
  return (
    <div>
      <div className="login-container">
        <h2 className='header'>Login</h2>

        <form className='login-form'>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Enter your email" required />

          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter your password" required />

          <button type="submit">Login</button>
        </form>
        <div className='register-link'>
          <p>Don't have an account?  <Link to="/Register">Register Here</Link></p>
        </div>
      </div>
    </div >
  )
}

export default Login
