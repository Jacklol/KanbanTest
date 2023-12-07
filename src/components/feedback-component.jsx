import React from 'react';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import user from '../assets/images/jonnyDeph.jpg';
import { TypesIcon } from '../types/TypesIcon';

export const FeedbackComponent = ({
  feedback,
  all,
                                    countFeedback
}) => {

  const feedbackTitles=[
    {
      id: 1,
      iconType: TypesIcon.PLUSFORBUTTON,
      iconWidth: px(16.971),
      iconHeight: px(16.971),
      viewBox: '0 0 16.971 16.971',
      title: 'Что вам понравилось?',
      objKey:'goodFeedback'
    },
    {
      id: 2,
      iconType: TypesIcon.MINUSFORBUTTON,
      iconWidth: px(16.5),
      iconHeight: px(1),
      viewBox: '0 0 16.5 1',
      title: 'Что вас огорчило?',
      objKey: 'badFeedback'
    },
  ]

  return (
    <>
      <div
        className='flex flex-column'
        style={{  marginBottom: px(10) }}
      >
        <div
          className='flex flex-row'
          style={{
            gap: px(10),
          }}
        >
          <div style={{paddingTop:px(7)}}><img
            className='rounded-[50%]'
            src={user}
            alt='user'
            style={{
              height: px(60),
              width: px(60),
            }}
          /></div>

          <div>
            <p
              className='font-normal'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                marginBottom: px(1),
              }}
            >
              Марина М.
            </p>
            <div className='flex flex-row items-center' style={{ gap: px(10), marginBottom: px(6) }}>
              <p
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
            <div className='flex flex-row' style={{ gap: px(4.7) }}>
              {[1, 2, 3, 4, 5].map((e) => (
                <Icon
                  type={all>=e?TypesIcon.LITTLEFEEDBACKSTARFILL:TypesIcon.LITTLEFEEDBACKSTARBORDER}
                  width={px(15)}
                  height={px(16)}
                  viewBox={'0 0 15 16'}
                />
              ))}
            </div>
          </div>
        </div>

        {feedbackTitles.map((item)=>(
          <>
            <div className='flex flex-row items-center' style={{gap:px(17),marginBottom:px(8),marginTop:px(10)}}>
              <div
                className='  flex justify-center items-center rounded-[50%] border-solid border-[1px] border-black '
                style={{
                  height: px(31),
                  width: px(31),
                }}
              >

                <Icon type={item.iconType} viewBox={item.viewBox} width={item.iconWidth} height={item.iconHeight} />
              </div>
              <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
                {item.title}
              </p>

            </div>



            {
              feedback.map((e)=>( <p className='font-light' style={{ fontSize: px(20), lineHeight: px(26) }}>
                {e[item.objKey]}</p>))
            }

          </>

        ))}



      </div>
    </>
  );
};

export default FeedbackComponent;
