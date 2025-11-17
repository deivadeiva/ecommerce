import React from 'react'
import './Styles/Contact.css'
import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <div>
      <div className='contact'>
        <h1 className='header'>Contact Us</h1>
        <form className='contact-form'>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="message">Message:</label>
          <textarea id="message" name="message" rows="4" required></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>

      <div className='footer'>
        <div className='footer-links'>
          <ul>
            <Link className="f" to="/home">Home</Link>
          </ul>
          <ul>
            <Link className="f" to="/product">Product</Link>
          </ul>
          <ul>
            <Link className="f" to="/contact">Contact</Link>
          </ul>
          <ul>
            <Link className="f" to="/login">Login</Link>
          </ul>
        </div>
        <div className='social-icons'>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          <a href="https://x.com/Sankarvish3005?t=2f80wRVHRrBAg4twGlpRgg&s=08" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          <a href="https://www.instagram.com/mr_hype_dude_250/profilecard/?igsh=MXM3bnN0N215cjdsNw==" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://www.linkedin.com/in/sankarvishvanath-sankar-48ba77271" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        </div>
        <p>© 2025 Appliance Store. All rights reserved.</p>
      </div>
      <div className='footer-bottom'>
        <p>Designed by Sankar Vishvanath</p>
        </div>
    </div>
  )
}

export default Contact
