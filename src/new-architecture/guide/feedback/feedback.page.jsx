import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { createGuideFeedback, deleteGuideReview } from '../../../actions/guide';
import { Button, CustomAlert, FeedbackStar, Main } from '../../../components';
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
  const [showSend, setShowSend] = useState();
  const [showDelete, setShowDelete] = useState();
  const navigate = useNavigate();

  const {
    data: { cabinet },
    updateFunction: updateGuide,
  } = useGuide();

  const [estimate, setEstimate] = useState({
    talking: 0,
    service: 0,
    knowlige: 0,
    payment: 0,
    result: 0,
  });

  const [feedback, setFeedback] = useState({ goodFeedback: '', badFeedback: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const arr = [1, 2, 3, 4, 5];

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await dispatch(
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
      await updateGuide();
      navigate(-1);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Main feedback title="Отзыв" fontSize={32} lineHeight={43} light withUserId>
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
          onClick={() => setShowSend(true)}
        >
          Отправить
        </Button>

        {cabinet?.GuideReviews?.map(item => item.profileId)?.includes(profile?.id) && (
          <div
            aria-hidden
            onClick={() => setShowDelete(true)}
            className="w-full"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: '#0A84FE',
              marginBottom: px(60),
              marginTop: px(20),
              textAlign: 'center',
            }}
          >
            Очистить свои прошлые оценки
          </div>
        )}
      </Main>
      {showSend && (
        <CustomAlert
          onClickButtonSubmit={onSubmit}
          title="Спасибо за оценку"
          single
          buttonRightText="Ок"
        />
      )}
      {showDelete && (
        <CustomAlert
          onClickButtonSubmit={async () => {
            await dispatch(deleteGuideReview({ guideId: cabinet?.id }));
            await updateGuide();
            setShowDelete(false);
          }}
          onClickButtonClose={() => setShowDelete(false)}
          title="Подтверждаете действие?"
          buttonLeftText="Нет"
          buttonRightText="Да"
        />
      )}
    </>
  );
};

export default FeedbackPage;
