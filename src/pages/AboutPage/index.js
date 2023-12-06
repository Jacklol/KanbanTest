import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { HeaderColorBack } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { Link } from 'react-router-dom';
import { TypesIcon } from '../../types/TypesIcon';

export const AboutPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navigateBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
   <div className='global-container '>
     <HeaderColorBack onClick={navigateBack}/>
     <main>
       <div className='flex flex-column justify-center items-center'>
         <div className='rounded-[35%] bg-[#dadada]' style={{
           height:px(41),
           width:px(41),
           marginTop:px(24)
         }}></div>
         <p className='font-light' style={{
           fontSize:px(20),
           lineHeight:px(26),
           marginTop:px(20)
         }}>Бронирование ......</p>
         <p className='font-normal' style={{
           fontSize:px(15),
           lineHeight:px(20),
           marginTop:px(10)
         }}>Версия: 1.0</p>
         <div className='flex flex-row items-center self-start' style={{
           gap:px(19.8),
           marginTop:px(30),
           paddingLeft:px(15)
         }}>
           <Icon
           type={TypesIcon.CLASS}
           width={px(29)}
           height={px(28)}
           viewBox={'0 0 29 28'}
           />
           <Link  style={{
             fontSize:px(20),
             lineHeight:px(26)}} to={'#'} className='text-black font-normal'>Оцените сайт</Link>
         </div>
       </div>
     </main>
   </div>
  );
};
