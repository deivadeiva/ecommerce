import React from 'react'
import { useState } from 'react';
import './Styles/Product.css'
import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import iron from '../assets/Homeappliance/iron.png';
import fridge from '../assets/Homeappliance/fridge.png';
import AC from '../assets/Homeappliance/AC.png';
import TV from '../assets/Homeappliance/TV.png';
import IPHONE from '../assets/mobiles/iphone.webp';
import sumsung from '../assets/mobiles/sumsung.png';
import nothing from '../assets/mobiles/nothing.png';
import oppo from '../assets/mobiles/OPPO.avif';
import bed from '../assets/furniture/bed.webp';
import sofa from '../assets/furniture/sofa.jpeg';
import tvunit from '../assets/furniture/tvunit.jpg';
import dinningtable from '../assets/furniture/dinningtable.webp';
import fastrack from '../assets/smartwatches/fastrack.png';
import noise from '../assets/smartwatches/noise.png';
import boult from '../assets/smartwatches/boult.png';
import sumsungwatch from '../assets/smartwatches/sumsungwatch.png';
import HP from '../assets/laptops/HP.png';
import LENOVO from '../assets/laptops/LENOVO.png';
import ACER from '../assets/laptops/ACER.png';
import ASUS from '../assets/laptops/ASUS.png';

const Product = () => {
 

  

  return (
    <>
      <div className='content'>
        <h1>HOME APPLIANCE</h1>
      </div>
      <div className='card-container'>
        <div className='card'>
          <img src={iron} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>IRON BOX</h2>
            <p>Spray: No</p>
            <p>Soleplate Type: NON STICK</p>
            <h3>price : 2,000</h3>
            <div className='btn-container'>
              <button className='btn' >BUY NOW</button>
              <button className='btn ' >ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={fridge} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>FRIDGE</h2>
            <p>235L: Good for 3-5 members</p>
            <p>2 Star : For Energy savings up to 20%</p>
            <h3>price : 40,000</h3>
            <div className='btn-container'>
              <button className='btn' >BUY NOW</button>
              <button className='btn' >ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={AC} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>A/C</h2>
            <p>1.5 Ton 3 Star Split AC</p>
            <p>Cooling Capacity: 5100 W</p>
            <h3>price : 25,000</h3>
            <div className='btn-container'>
              <button className='btn' >BUY NOW</button>
              <button className='btn' >ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={TV} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>LED TV</h2>
            <p>43 inch 4K Ultra HD </p>
            <p>Resolution: 3840 x 2160 Pixels</p>
            <h3>price : 20,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
      </div>
      <div className='content'>
        <h1>MOBILE-PHONES</h1>
      </div>
      <div className='card-container'>
        <div className='card'>
          <img src={IPHONE} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>IPHONE 13</h2>
            <p>16GB RAM | 256GB ROM</p>
            <p>A15 Bionic Chip Processor</p>
            <h3>Price : 60,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={sumsung} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>SUMSUNG A15</h2>
            <p>6 GB RAM | 128 GB ROM</p>
            <p>Dimensity 6100+ Processor</p>
            <h3>Price : 25,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={nothing} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>NOTHING 2A</h2>
            <p>8 GB RAM | 256 GB ROM</p>
            <p>Dimensity 7200 Pro Processor</p>
            <h3>Price : 30,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={oppo} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>OPPO A14</h2>
            <p>6 GB RAM | 128 GB ROM</p>
            <p>Dimensity 6100+ Processor</p>
            <h3>Price : 25,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
      </div>
      <div className='content'>
        <h1>HOME FURNITURE</h1>
      </div>
      <div className='card-container'>
        <div className='card'>
          <img src={dinningtable} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>DINNING TABLE</h2>
            <p>Table Top Material: Solid Wood</p>
            <p>Seating Capacity: 4 Seater</p>
            <h3>price : 29,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn ' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={bed} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>BED</h2>
            <p>Bed Material Subtype: Particle Board</p>
            <p>Recommended Mattress </p>
            <h3>price : 40,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={tvunit} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>TV UNIT</h2>
            <p>Material: Particle Board</p>
            <p>Ideal TV Size: 43 inch</p>
            <h3>price : 25,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={sofa} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>SOFA</h2>
            <p>Frame Material: Solid Wood </p>
            <p>Filling Material: Foam</p>
            <h3>price : 35,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
      </div>
      <div className='content'>
        <h1>SMART WATCHES</h1>
      </div>
      <div className='card-container'>
        <div className='card'>
          <img src={fastrack} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>FASTRACK</h2>
            <p>Fastrack Revoltt XR1 </p>
            <p>Battery Life of up to 5 Days</p>
            <h3>Price : 2,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={noise} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>NOISE</h2>
            <p>Noise Health SuiteTM: Blood Oxygen</p>
            <p>60 Sports mode & 100+ watch faces</p>
            <h3>Price : 2,500</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={boult} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>BOULT</h2>
            <p>1.43 AMOLED Screen, 1000 Nits</p>
            <p>IP68 Water Resistant, AI Voice</p>
            <h3>Price : 1,500</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={sumsungwatch} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>SUMSUNG WATCH</h2>
            <p>The Samsung Galaxy Fit 3 Smartwatch</p>
            <p>7 Days Service Center Replacement</p>
            <h3>Price : 5,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
      </div>
      <div className='content'>
        <h1>LAPTOPS</h1>
      </div>
      <div className='card-container'>
        <div className='card'>
          <img src={HP} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>HP PAVILION</h2>
            <p>HP Pavilion Intel Core i5</p>
            <p>8 GB/256 GB SSD</p>
            <h3>price : 40,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn ' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={LENOVO} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>LENOVO</h2>
            <p> INTEL I7 PROCESSOR</p>
            <p>8GB | 512GB</p>
            <h3>price : 50,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={ACER} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>ACER ASPIRE</h2>
            <p>RYZEN5 PROCESSOR</p>
            <p>4GB | 256GB</p>
            <h3>price : 25,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={ASUS} alt='Appliance' style={{ width: '300px', height: '300px' }} />
          <div className='card-content'>
            <h2>ASUS GAMING</h2>
            <p>RYZEN5 | 7000 SERIES </p>
            <p>16GB| 512GB</p>
            <h3>price : 60,000</h3>
            <div className='btn-container'>
              <button className='btn' onClick={() => handleBuyNow({ name: 'IRON BOX', price: 2000 })}>BUY NOW</button>
              <button className='btn' onClick={() => handleAddToCart({ name: 'IRON BOX', price: 2000 })}>ADD TO CART</button>
            </div>
          </div>
        </div>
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


    </>
  )
}

export default Product
