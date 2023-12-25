import React from "react"
import ad1Image from '../assets/images/ad-1.png';
import { Link } from 'react-router-dom';
import { px } from '../constants/Px';

export const Banner = () => {
  return (

      <div className=' bg-[#e8f2ff]' style={{
        padding: `${ px(10)} ${px(15)}`,

      }}>
        <Link to='https://yudginstudio.by' target="_blank">
          <img  src={ad1Image}  alt='home-ad-1' />
        </Link>
      </div>


  )
}

export default Banner
