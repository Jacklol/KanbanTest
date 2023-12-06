import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Button, HeaderColorBack } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { Link } from 'react-router-dom';
import { TypesIcon } from '../../types/TypesIcon';

export const FeedbackPage = () => {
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
     <main>
<p>Отзыв</p>
       <div>
         <div><Icon color={'red'} type={TypesIcon.FEEDBACKSTAR} width={px(31)} height={px(31)} viewBox={'0 0 31 31'}/></div>
         <div></div>
         <div></div>
         <div></div>
         <div></div>
         <textarea/>
         <Button>Отправить</Button>
       </div>
     </main>
   </div>
  );
};
