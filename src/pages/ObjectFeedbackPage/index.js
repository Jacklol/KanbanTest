import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Banner, Button, FeedbackStar, Main } from '../../components';
import { px } from '../../constants/Px';
import { useDispatch } from 'react-redux';
import { TypesIcon } from '../../types/TypesIcon';
import { Icon } from '../../components/Icon';
import user from '../../assets/images/jonnyDeph.jpg';

export const ObjectFeedbackPage = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  const [estimate, setEstimate] = useState({
    serviceEstimate: 0,
    cleaningEstimate: 0,
    silenceEstimate: 0,
    guardEstimate: 0,
    attendanceEstimate: 0,
  });

  const entriesEstimate = Object.entries(estimate);


  const commonEstimate = Math.round(
    entriesEstimate
      ?.map(([key, value], index) => {
        return value;
      })
      .reduce((pred, next) => {
        return pred + next;
      }) / 5,
  );




  const [feedback, setFeedback] = useState({goodFeedback:'',badFeedback:''});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const arr = [1, 2, 3, 4, 5];

  // const onSubmit = (e) => {
  //   e.preventDefault();
  //   try {
  //     dispatch(addFeedback({ rating: estimate, text: feedback }));
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };


  const criterion = [
    { id: 1, objectKey: 'serviceEstimate', title: 'Сервис' },
    { id: 2, objectKey: 'cleaningEstimate', title: 'Чистота' },
    { id: 3, objectKey: 'silenceEstimate', title: 'Тишина' },
    { id: 4, objectKey: 'guardEstimate', title: 'Охрана' },
    { id: 5, objectKey: 'attendanceEstimate', title: 'Услуги' },
  ];

  console.log(feedback);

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
      <div className='flex flex-column' style={{ gap: px(10), marginTop: px(36) }}>
        {criterion.map((item) => (
          <div className='flex flex-row justify-between items-center' style={{ height: px(31) }}>
            <p className='font-normal' style={{ fontSize: px(15), lineHeight: px(20) }}>
              {item.title}
            </p>
            <div
              className='flex flex-row justify-center items-center'
              style={{ marginTop: px(18), marginBottom: px(18), gap: px(10) }}
            >
              {arr.map((e) => (
                <FeedbackStar
                  starId={e}
                  objectKey={item.objectKey}
                  estimate={estimate}
                  setEstimate={setEstimate}
                  createObjectFeedback
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-column '>
        {[
          {
            id: 1,
            iconType: TypesIcon.PLUSFORBUTTON,
            iconWidth: px(16.971),
            iconHeight: px(16.971),
            viewBox: '0 0 16.971 16.971',
            title: 'Что вам понравилось?',
          },
          {
            id: 2,
            iconType: TypesIcon.MINUSFORBUTTON,
            iconWidth: px(16.5),
            iconHeight: px(1),
            viewBox: '0 0 16.5 1',
            title: 'Что вас огорчило?',
          },
        ].map((item) => (
          <>
            <div
              className='flex flex-row items-center'
              style={{ gap: px(17), marginBottom: px(10), marginTop: px(20) }}
            >
              <div
                className=' font-[100] flex justify-center items-center text-lg rounded-[50%] border-solid border-[1px] border-black '
                style={{
                  height: px(31),
                  width: px(31),
                  fontSize: px(40),
                  lineHeight: px(48),
                }}
              >
                <Icon
                  type={item.iconType}
                  viewBox={item.viewBox}
                  width={item.iconWidth}
                  height={item.iconHeight}
                />
              </div>
              <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
                {item.title}
              </p>
            </div>
            <div
              className='flex flex-row'
              style={{
                paddingBottom: px(10),
                gap: px(10),
              }}
            >
              <img
                className='rounded-[50%]'
                src={user}
                alt='user'
                style={{
                  height: px(60),
                  width: px(60),
                }}
              />
              <div>
                <p
                  className='font-normal'
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                >
                  Григорий Отрепьев
                </p>
                <div className='flex flex-row'><p
                  className='font-normal'
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  09:03
                </p>
                  <p
                    className='font-normal'
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                  >
                   21 сентября
                  </p>
                </div>
                <div></div>
                <p>отзыв</p>
                <p>спасибо за отзыв</p>
              </div>
            </div>
          </>
        ))}
      </div>


    </Main>
  );
};
