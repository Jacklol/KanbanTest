import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Button, FeedbackStar, Main } from '../../components';
import { px } from '../../constants/Px';
import { addFeedback } from '../../actions/feedback';
import { useDispatch } from 'react-redux';



export const FeedbackPage = () => {

  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const [estimate, setEstimate] = useState(0)

  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const arr = Array(5).fill(null)

  const onSubmit = (e) => {
    e.preventDefault();
    try {
      dispatch(addFeedback({ rating: estimate, text: feedback }));
    } catch (error) {console.log(error)}
  };

  return (
   <Main feedback title='Отзыв' fontSize={32} lineHeight={43} light navigatePatch='/about' >

     <div className='flex flex-row justify-center items-center' style={{marginTop:px(18),marginBottom:px(18),gap:px(10)}}>
       {arr.map(()=>(         <FeedbackStar estimate={estimate} setEstimate={setEstimate} />
       ))}
       </div>
     <textarea
       className='border-solid border-[1px] border-black border-opacity-30 w-full resize-none font-normal placeholder:text-black placeholder:opacity-50'
       style={{
         height: px(151),
         fontSize: px(20),
         lineHeight: px(26),
         paddingLeft: px(18),
         marginBottom:px(10)
       }}
       placeholder='Ваш отзыв...'
        value={feedback}
       onChange={(e)=>setFeedback(e.target.value)}
     />
     <Button className='w-full' borderRadius={0} fontSize={24} lineHeight={32} height={60} onClick={onSubmit}>Отправить</Button>
     </Main>

  );
};
