import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Button, FeedbackComponent, Main } from '../../components';
import { px } from '../../constants/Px';
import { useDispatch, useSelector } from 'react-redux';
import { feedbackSelector } from '../../selectors/event-review';
import { getObjectFeedback } from '../../actions/event-review';
import { feedbackComponentCriterion } from '../../constants/Component';
import FeedbackStar from '../../components/feedback-star';

export const ObjectFeedbackPage = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  const [seeAllFeedback, setSeeAllFeedback] = useState(false);
  const data = useSelector(feedbackSelector);
  useEffect(() => {
    dispatch(getObjectFeedback({ id: 14 }));
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const arr = [1, 2, 3, 4, 5];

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
      <div className='flex flex-column ' style={{ gap: px(10), marginTop: px(36) }}>
        {feedbackComponentCriterion.map((item) => (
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
                  feedbackEstimate={data}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: px(20) }}>
        {seeAllFeedback
          ? data?.map((item) => {
              if (item) return <FeedbackComponent data={item} countFeedback={data.length} />;
            })
          : data?.slice(0, 1)?.map((item) => {
              if (item) return <FeedbackComponent data={item} countFeedback={data.length} />;
            })}

        {data?.length > 1 && !seeAllFeedback && (
          <Button
            className='border-solid border-black border-[1px] m-auto '
            marginTop={12}
            fontSize={20}
            lineHeight={26}
            bgColor={'transparent'}
            color={'#000'}
            onClick={() => setSeeAllFeedback(true)}
          >
            Посмотреть все
          </Button>
        )}
      </div>
    </Main>
  );
};
