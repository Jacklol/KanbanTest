/* eslint-disable camelcase */
/* eslint-disable no-unsafe-optional-chaining */
import { createFeedback, deleteFeedback, getFeedbackAverage } from '@api/booking';
import { COLORS } from '@colors';
import { Button, CustomAlert, FeedbackStar, LoaderComponent, Main } from '@components';
import { feedbackComponentCriterion } from '@constants/Component';
import { px } from '@utils';
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

export const UserFeedbackPage = () => {
  const { pathname, state } = useLocation();
  const [showSend, setShowSend] = useState();
  const [showDelete, setShowDelete] = useState();
  const [showDeleteButton, setShowDeleteButton] = useState();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [reviews, setReviews] = useState();

  const [estimate, setEstimate] = useState({
    guarantees: 0,
    cleanliness: 0,
    silence: 0,
    rules: 0,
    payment: 0,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    localStorage.setItem('feedbackState', JSON.stringify(state));
  }, [state]);

  const arr = [1, 2, 3, 4, 5];

  const onSubmit = async e => {
    e.preventDefault();
    setShowSend(false);
    setIsLoading(true);
    try {
      const { guarantees, cleanliness, silence, payment, rules } = estimate;
      await createFeedback({
        guarantees,
        cleanliness,
        silence,
        payment,
        rules,
        reservationId:
          state.reservationId || JSON.parse(localStorage.getItem('feedbackState'))?.reservationId,
        profileId: state.profileId || JSON.parse(localStorage.getItem('feedbackState'))?.profileId,
      });
      navigate(-1);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const isRatingListFull = !Object.values(estimate).every(num => num > 0);

  useEffect(() => {
    if (
      (state.profileId || JSON.parse(localStorage.getItem('feedbackState'))?.profileId) &&
      !(state.editable || JSON.parse(localStorage.getItem('feedbackState'))?.editable)
    )
      getFeedbackAverage(
        state?.profileId || JSON.parse(localStorage.getItem('feedbackState'))?.profileId,
      ).then(res => {
        const {
          guarantees_average,
          cleanliness_average,
          silence_average,
          payment_average,
          rules_average,
        } = res.data.data;
        setReviews([
          {
            guarantees: guarantees_average,
            cleanliness: cleanliness_average,
            silence: silence_average,
            payment: payment_average,
            rules: rules_average,
          },
        ]);
      });
    else
      getFeedbackAverage(
        state?.profileId || JSON.parse(localStorage.getItem('feedbackState'))?.profileId,
        state?.eventId || JSON.parse(localStorage.getItem('feedbackState'))?.eventId,
      ).then(res => {
        const { guarantees_average } = res.data.data;
        if (guarantees_average === 0) setShowDeleteButton(false);
        else setShowDeleteButton(true);
      });
  }, [state?.profileId]);

  return (
    <>
      {isLoading === true ? <LoaderComponent /> : null}
      <Main
        feedback
        title="Оценка"
        fontSize={32}
        lineHeight={43}
        light
        withUserId={state?.profileId}
        paddingBottom={60}
      >
        {state?.editable === true ||
        JSON.parse(localStorage.getItem('feedbackState'))?.editable === true ? (
          <>
            <div className="flex-column flex" style={{ gap: px(10), marginTop: px(36) }}>
              {feedbackComponentCriterion.map(item => (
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
                    {arr.map(star => (
                      <FeedbackStar
                        key={star}
                        starId={star}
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
            <Button
              className="w-full"
              borderRadius={5}
              marginTop={20}
              fontSize={24}
              lineHeight={32}
              height={60}
              disabled={isRatingListFull}
              onClick={() => setShowSend(true)}
            >
              Отправить
            </Button>
            {showDeleteButton === true ? (
              <button
                type="button"
                onClick={() => setShowDelete(true)}
                className="w-full text-center"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  color: COLORS.blueVivid,
                  marginTop: px(20),
                }}
              >
                Очистить свои прошлые оценки
              </button>
            ) : null}
          </>
        ) : (
          <div
            className="flex-column flex"
            style={{ gap: px(10), marginTop: px(36), marginBottom: px(20) }}
          >
            {feedbackComponentCriterion.map(item => (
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
                  {arr.map(star => (
                    <FeedbackStar
                      key={star}
                      starId={star}
                      objectKey={item.objectKey}
                      objectFeedback
                      feedbackEstimate={reviews}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Main>

      {showSend === true ? (
        <CustomAlert
          onClickButtonSubmit={onSubmit}
          title="Спасибо за оценку"
          single
          buttonRightText="Ок"
        />
      ) : null}
      {showDelete === true ? (
        <CustomAlert
          onClickButtonSubmit={async () => {
            await deleteFeedback({
              eventId: state.eventId || JSON.parse(localStorage.getItem('feedbackState'))?.eventId,
              profileId:
                state.profileId || JSON.parse(localStorage.getItem('feedbackState'))?.profileId,
            });
            setShowDelete(false);
          }}
          onClickButtonClose={() => setShowDelete(false)}
          title="Подтверждаете действие?"
          buttonLeftText="Нет"
          buttonRightText="Да"
        />
      ) : null}
    </>
  );
};

export default UserFeedbackPage;
