import React from 'react'
import './Hero.css'
import smarthome_img from '../Assets/site/smart-home.png'

const Hero = () => {
  return (
    <div className='hero'>
       <div className="hero-left">
       <img src={smarthome_img} alt=""/>
     <p> <h2>Best possible Smart Home Appliances you can get the online </h2></p>
     <p><h2>Best Resonable Price comapre and buy</h2></p>
     </div>
       </div>
  )
}

export default Hero