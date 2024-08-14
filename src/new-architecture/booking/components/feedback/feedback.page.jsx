/* eslint-disable camelcase */
/* eslint-disable no-unsafe-optional-chaining */
import { createFeedback, deleteFeedback, getFeedbackAverage } from '@api/booking';
import { Button, CustomAlert, FeedbackStar, LoaderComponent, Main } from '@components';
import { feedbackComponentCriterion } from '@constants/Component';
import { px } from '@utils';
import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

export const UserFeedbackPage = () => {
  const { pathname, state } = useLocation();
  const [showSend, setShowSend] = useState();
  const [showDelete, setShowDelete] = useState();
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

  const arr = [1, 2, 3, 4, 5];

  const onSubmit = async e => {
    setShowSend(false);
    setIsLoading(true);
    e.preventDefault();
    try {
      const { guarantees, cleanliness, silence, payment, rules } = estimate;
      await createFeedback({
        guarantees,
        cleanliness,
        silence,
        payment,
        rules,
        reservationId: state.reservationId,
        profileId: state.profileId,
      });
      navigate(-1);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const isRatingListFull = useMemo(
    () => !Object.values(estimate).every(num => num > 0),
    [JSON.stringify(estimate)],
  );

  useEffect(() => {
    if (state?.profileId && !state.editable)
      getFeedbackAverage(state?.profileId).then(res => {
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
  }, [state?.profileId]);

  return (
    <>
      {isLoading && <LoaderComponent />}
      <Main
        feedback
        title="Оценка"
        fontSize={32}
        lineHeight={43}
        light
        withUserId={state?.profileId}
        paddingBottom={60}
      >
        {state?.editable && (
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
        )}

        {!state?.editable && (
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
                  {arr.map(e => (
                    <FeedbackStar
                      key={e}
                      starId={e}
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

        {state?.editable && (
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
        )}

        {state?.editable && (
          <div
            aria-hidden
            onClick={() => setShowDelete(true)}
            className="w-full"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: '#0A84FE',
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
            await deleteFeedback({ eventId: state.eventId, profileId: state.profileId });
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

export default UserFeedbackPage;
