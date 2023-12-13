import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Button, FeedbackComponent, Main } from '../../components';
import { px } from '../../constants/Px';
import { useDispatch, useSelector } from 'react-redux';
import { feedbackSelector } from '../../selectors/event-review';
import { getObjectFeedback } from '../../actions/event-review';

export const ObjectFeedbackPage = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  const [seeAllFeedback, setSeeAllFeedback] = useState(false);
  const data = useSelector(feedbackSelector);
  useEffect(() => {
    dispatch(getObjectFeedback({ id: 13 }));
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
      <div style={{ marginTop: px(19) }}>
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
            marginTop={20}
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
