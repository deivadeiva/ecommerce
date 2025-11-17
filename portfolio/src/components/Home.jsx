import { useState } from 'react';
import { Link } from 'react-router-dom'
import logo1 from '../assets/logo1.png'
import ban1 from '../assets/ban1.jpg';
import ban2 from '../assets/ban2.jpg';
import ban3 from '../assets/ban3.avif';
import ban4 from '../assets/ban4.jpg';
import homeimg from '../assets/Homepageimages/homeimg.png';
import './Styles/Home.css';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Home = () => {
 

  

  return (
    <>

      <div>
        <navbar className='navbar'>
          <div className='logo'>
            <img src={logo1} alt="Logo" className='logo-img' style={{ width: '32vh', height: '80px' }} />
          </div>
          <ul>
            <Link className="navlinks" to="/home">Home</Link>
          </ul>
          <ul>
            <Link className="navlinks" to="/product">Product</Link>
          </ul>
          <ul>
            <Link className="navlinks" to="/Contact">Contact</Link>
          </ul>
          <ul>
            <Link className="navlinks" to="/login">Login</Link>
          </ul>
          <ul>
            <Link className="navlinks" to="/cart">Cart</Link>
          </ul>
        </navbar></div>

      <div className='slider'>
        <div className='slides'>
          <img src={ban1} alt="Home Background" style={{ width: '100%', height: '625px' }} />
          <img src={ban2} alt="Home Background" style={{ width: '100%', height: '625px' }} />
          <img src={ban3} alt="Home Background" style={{ width: '100%', height: '625px' }} />
          <img src={ban4} alt="Home Background" style={{ width: '100%', height: '625px' }} />
        </div>
      </div>
      <div className='mark'>
        <marquee>OFFER CLOSES SOON | GRAB IT FAST |</marquee>
      </div>
      <div className='home-content'>
        <h1 className='home-header'>Welcome to Appliance Store</h1>
        <p className='home-description'>Your one-stop shop for all home appliances. Explore our wide range of products and enjoy exclusive offers.</p>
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
          <a href="" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          <a href="https://www.instagram.com/hifi_k_i_l_l_e_r?igsh=MWxiMHF4eW92d2xhOQ==
" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://www.linkedin.com/in/deiva-natha=profile&utm_medium=android_app " target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        </div>
        <p>© 2025 Appliance Store. All rights reserved.</p>
      </div>

    </>
  )
};

export default Home;
