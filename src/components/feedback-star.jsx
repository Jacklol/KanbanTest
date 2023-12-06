import React, { useState } from 'react';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';

export const FeedbackStar = ({estimate,setEstimate}) => {

  const [bg, setBg] = useState(false)

  const appEstimate =()=>{
    if(!bg){
      setBg(!bg)
      setEstimate( estimate=>estimate + 1)
        }
    if(bg ){
      setBg(!bg)
      setEstimate(estimate=>estimate-1)
    }
  }
  const starBg = bg?'FEEDBACKSTARFILL':'FEEDBACKSTARBORDER'
  return (
    <div onClick={appEstimate}><Icon type={TypesIcon[starBg]} width={px(31)} height={px(31)} viewBox={'0 0 31 31'}/></div>

  );
};

export default FeedbackStar;