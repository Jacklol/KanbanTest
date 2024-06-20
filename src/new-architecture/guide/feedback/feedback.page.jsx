import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';

import { createGuideFeedback } from '../../../actions/guide';
import { Button, FeedbackStar, Main } from '../../../components';
import { Icon } from '../../../components/Icon';
import {
  createFeedbackPageFeedbackButtonIcons,
  createGuideFeedbackPage,
} from '../../../constants/Component'; 
import { profileSelector } from '../../../selectors/profile';
import { px } from '../../utils';
import { useGuide } from '../hooks';

export const FeedbackPage = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const {
    data: { cabinet },
  } = useGuide();

  const [estimate, setEstimate] = useState({
    talking: 0,
    service: 0,
    knowlige: 0,
    payment: 0,
    result: 0,
  });

  console.log(profile);

  const [feedback, setFeedback] = useState({ goodFeedback: '', badFeedback: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const arr = [1, 2, 3, 4, 5];

  const onSubmit = e => {
    e.preventDefault();
    try {
      dispatch(
        createGuideFeedback({
          talking: estimate.talking,
          service: estimate.service,
          knowlige: estimate.knowlige,
          payment: estimate.payment,
          result: estimate.result,
          positiveText: feedback.goodFeedback,
          negativeText: feedback.badFeedback,
          guideId: cabinet?.id,
        }),
      );
    } catch (error) {}
  };

  return (
    <Main
      feedback
      title="Отзыв"
      fontSize={32}
      lineHeight={43}
      light
      navigatePatch="/about"
      withUserId
    >
      <div className="flex-column flex" style={{ gap: px(10), marginTop: px(36) }}>
        {createGuideFeedbackPage.map(item => (
          <div
            key={item.id}
            className="flex flex-row items-center justify-between"
            style={{ height: px(31) }}
          >
            <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
              {item.title}
            </p>
            <div
              className="flex flex-row items-center justify-center"
              style={{ marginTop: px(18), marginBottom: px(18), gap: px(10) }}
            >
              {arr.map(e => (
                <FeedbackStar
                  key={e}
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

      <div className="flex-column flex ">
        {createFeedbackPageFeedbackButtonIcons.map(item => (
          <>
            <div
              className="flex flex-row items-center"
              style={{ gap: px(17), marginBottom: px(10), marginTop: px(20) }}
            >
              <div
                className="  flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black "
                style={{
                  height: px(31),
                  width: px(31),
                }}
              >
                <Icon
                  type={item.iconType}
                  viewBox={item.viewBox}
                  width={item.iconWidth}
                  height={item.iconHeight}
                />
              </div>
              <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
                {item.title}
              </p>
            </div>
            <textarea
              className="w-full resize-none rounded-[2%] border-[1px] border-solid border-black border-opacity-30 font-normal outline-none placeholder:text-black placeholder:opacity-50"
              style={{
                height: px(114),
                fontSize: px(20),
                lineHeight: px(26),
                paddingLeft: px(20),
              }}
              placeholder="Ваш отзыв..."
              value={item.id === 1 ? feedback.goodFeedback : feedback.badFeedback}
              onChange={e =>
                item.id === 1
                  ? setFeedback({ ...feedback, goodFeedback: e.target.value })
                  : setFeedback({ ...feedback, badFeedback: e.target.value })
              }
            />
          </>
        ))}
      </div>

      <Button
        className="w-full"
        borderRadius={5}
        marginTop={10}
        fontSize={24}
        lineHeight={32}
        height={60}
        disabled={!Object.values(estimate).every(num => num > 0)}
        onClick={onSubmit}
      >
        Отправить
      </Button>
    </Main>
  );
};

export default FeedbackPage;
