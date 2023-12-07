import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Banner, Button, FeedbackComponent, FeedbackStar, Main } from '../../components';
import { px } from '../../constants/Px';
import { useDispatch } from 'react-redux';


export const ObjectFeedbackPage = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();







  const [seeAllFeedback,setSeeAllFeedback] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const arr = [1, 2, 3, 4, 5];

  // const onSubmit = (e) => {
  //   e.preventDefault();
  //   try {
  //     dispatch(addObjectFeedback({ rating: estimate, text: feedback }));
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

 const feedback =  [
    {
      feedback: [
        {
          id:1,
          badFeedback:
            'Долго происходил заезд. Не так вкусно готовили в этот раз. При заселении были не достаточно любезны…далее',
          goodFeedback:
            'Очень хорошая еда. Игра шикарная. Чисто. Персонал вежливый. Сервис отличный. Рекомендую всем…далее',
        },
      ],
    },
    {

      feedback: [
        {
          id:2,
          badFeedback:
            'Долго происходил заезд. Не так вкусно готовили в этот раз. При заселении были не достаточно любезны…далее',
          goodFeedback:
            'Очень хорошая еда. Игра шикарная. Чисто. Персонал вежливый. Сервис отличный. Рекомендую всем…далее',
        },
      ],
    },
    {
      feedback: [
        {
          id:3,
          badFeedback:
            'Долго происходил заезд. Не так вкусно готовили в этот раз. При заселении были не достаточно любезны…далее',
          goodFeedback:
            'Очень хорошая еда. Игра шикарная. Чисто. Персонал вежливый. Сервис отличный. Рекомендую всем…далее',
        },
      ],
    },
  ]

  const criterion = [
    { id: 1, objectKey: 'serviceEstimate', title: 'Сервис' },
    { id: 2, objectKey: 'cleaningEstimate', title: 'Чистота' },
    { id: 3, objectKey: 'silenceEstimate', title: 'Тишина' },
    { id: 4, objectKey: 'guardEstimate', title: 'Охрана' },
    { id: 5, objectKey: 'attendanceEstimate', title: 'Услуги' },
  ];

  console.log(feedback);

  const test = {
    serviceEstimate: 1,
    cleaningEstimate: 5,
    silenceEstimate: 4,
    guardEstimate: 3,
    attendanceEstimate: 2,
  }



  const all = 2

  return (
    <Main
      feedback
      title='Отзывы'
      fontSize={32}
      lineHeight={43}
      light
      navigatePatch='/about'
      withUserId
      withBanner
    >
      <div
        className='flex flex-column '
        style={{ gap: px(10), marginTop: px(36), marginBottom: px(20) }}
      >
        {criterion.map((item) => (
          <div className='flex flex-row justify-between items-center' style={{ height: px(31) }}>
            <p className='font-normal' style={{ fontSize: px(15), lineHeight: px(20) }}>
              {item.title}
            </p>
            <div className='flex flex-row justify-center items-center' style={{ gap: px(10) }}>
              {arr.map((e) => (
                <FeedbackStar
                  starId={e}
                  objectKey={item.objectKey}
                  objectFeedback
                  test={test}

                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: px(10) }}>
        {feedback.map((item) => {
          return seeAllFeedback?
         <FeedbackComponent feedback={item.feedback} all={all} countFeedback={feedback.length} />:
           ( item?.feedback[0].id === 1  &&  <FeedbackComponent feedback={item.feedback} all={all} countFeedback={feedback.length} />)
        })}
      </div>

      {(feedback.length>1 && !seeAllFeedback)  && <Button
        className='border-solid border-black border-[1px] m-auto '
        marginTop={20}
        fontSize={20}
        lineHeight={26}
        bgColor={'transparent'}
        color={'#000'}
        onClick={()=>setSeeAllFeedback(true)}
      >
        Посмотреть все
      </Button>}

    </Main>
  );
};
