/* eslint-disable no-unsafe-optional-chaining */
import { addObjectFeedback, deleteObjectFeedback, getObjectFeedback } from '@actions/event-review';
import {
  Button,
  CustomAlert,
  FeedbackStar,
  LoaderComponent,
  Main,
  TruncatedComponent,
} from '@components';
import { Icon } from '@components/Icon';
import {
  createFeedbackButtonIcons,
  createFeedbackPageFeedbackButtonIcons,
  feedbackComponentCriterion,
  profileTypes,
  userCardMonthDate,
} from '@constants/Component';
import { authActiveType } from '@selectors/auth';
import { feedbackSelector } from '@selectors/event-review';
import { profileSelector } from '@selectors/profile';
import { TypesIcon } from '@types/TypesIcon';
import { capitalizeFirstLetter, px } from '@utils';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { useObject } from '../hooks';

export const FeedbackPage = () => {
  const { pathname, state } = useLocation();
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);
  const reviews = useSelector(feedbackSelector);
  const [showSend, setShowSend] = useState();
  const [showDelete, setShowDelete] = useState();
  const navigate = useNavigate();
  const activeType = useSelector(authActiveType);
  const [isLoading, setIsLoading] = useState(false);

  const {
    data: { object },
  } = useObject();

  const [estimate, setEstimate] = useState({
    guarantees: 0,
    cleanliness: 0,
    silence: 0,
    rules: 0,
    payment: 0,
  });

  const [feedback, setFeedback] = useState({ goodFeedback: '', badFeedback: '' });

  const isObjectType =
    activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const rank = [1, 2, 3, 4, 5];

  const onSubmit = async e => {
    e.preventDefault();
    setShowSend(false);
    setIsLoading(true);
    try {
      const { guarantees, cleanliness, silence, payment, rules } = estimate;
      await dispatch(
        addObjectFeedback({
          guarantees,
          cleanliness,
          silence,
          payment,
          rules,
          positiveText: feedback.goodFeedback,
          negativeText: feedback.badFeedback,
          eventId: state?.eventId || object?.id,
        }),
      );
      await dispatch(getObjectFeedback({ id: state?.eventId || object?.id }));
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
    if (object?.id && isObjectType) {
      setIsLoading(true);
      dispatch(getObjectFeedback({ id: object?.id })).then(() => setIsLoading(false));
    }
  }, [object?.id, dispatch, isObjectType]);

  return (
    <>
      {isLoading === true ? <LoaderComponent /> : null}
      <Main
        style={{ marginTop: px(60) }}
        banner
        feedback
        title="Оценка"
        fontSize={32}
        lineHeight={32}
        light
        withUserId={state?.eventId || object?.id}
        paddingBottom={60}
        fixed
      >
        {!(
          activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT
        ) && (
          <div className="flex-column flex" style={{ gap: px(10), marginTop: px(38) }}>
            {feedbackComponentCriterion.map(item => (
              <div
                key={item.id}
                className="flex flex-row items-center justify-between"
                style={{ height: px(31) }}
              >
                <p
                  className="font-normal"
                  style={{ fontSize: px(15), lineHeight: px(15), color: '#3F3F3F' }}
                >
                  {item.title}
                </p>
                <div
                  className="flex flex-row items-center justify-center"
                  style={{ marginTop: px(18), marginBottom: px(18), gap: px(10) }}
                >
                  {rank.map(e => (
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

        {isObjectType === true ? (
          <>
            <div
              className="flex-column flex"
              style={{ gap: px(10), marginTop: px(38), marginBottom: px(20) }}
            >
              {feedbackComponentCriterion.map(item => (
                <div
                  key={item.id}
                  className="flex flex-row items-center justify-between"
                  style={{ height: px(31) }}
                >
                  <p
                    className="font-normal"
                    style={{ fontSize: px(15), lineHeight: px(15), color: '#3F3F3F' }}
                  >
                    {item.title}
                  </p>
                  <div
                    className="flex flex-row items-center justify-center"
                    style={{ gap: px(10) }}
                  >
                    {rank.map(e => (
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
            <div style={{ marginTop: px(26) }}>
              {reviews?.map(item_ => {
                if (item_.positiveText !== '' || item_.negativeText !== '')
                  return (
                    <div key={item_?.id}>
                      {(item_.positiveText !== '' || item_.negativeText !== '') && (
                        <div
                          className="flex flex-row"
                          style={{
                            paddingBottom: px(0),
                            alignItems: 'center',
                            gap: px(10),
                          }}
                        >
                          <div>
                            {item_?.profile?.avatar?.url ? (
                              <img
                                className="rounded-[50%]"
                                src={`${import.meta.env?.VITE_REACT_APP_STATIC_URL}${item_?.profile?.avatar?.url}`}
                                alt="user"
                                style={{
                                  height: px(60),
                                  width: px(60),
                                }}
                              />
                            ) : (
                              <div
                                style={{ height: px(60), width: px(60) }}
                                className="flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-50"
                              >
                                <p
                                  className="font-light text-black"
                                  style={{ fontSize: px(40), lineHeight: px(43) }}
                                >
                                  {item_?.profile?.name[0]}
                                </p>
                              </div>
                            )}
                          </div>
                          <div>
                            <p
                              className="... overflow-hidden text-ellipsis whitespace-nowrap font-normal"
                              style={{
                                fontSize: px(20),
                                lineHeight: px(20),
                                width: px(185),
                                marginBottom: px(5),
                              }}
                            >
                              {item_?.profile?.name}
                            </p>
                            <div className="flex" style={{ gap: px(10), marginBottom: px(6) }}>
                              <p
                                className="font-normal"
                                style={{
                                  fontSize: px(15),
                                  lineHeight: px(15),
                                }}
                              >
                                {new Date(item_?.createdAt).toString().slice(15, 21)}
                              </p>
                              <p
                                className="font-normal"
                                style={{
                                  fontSize: px(15),
                                  lineHeight: px(15),
                                }}
                              >
                                {`${new Date(item_?.createdAt).getDate()} ${userCardMonthDate[new Date(item_?.createdAt).getMonth()].toLowerCase()}`}
                              </p>
                            </div>
                            <div className="flex flex-row" style={{ gap: px(4.7) }}>
                              {rank.map(e => (
                                <Icon
                                  key={e}
                                  type={
                                    item_?.totalRating >= e - 0.5
                                      ? TypesIcon.LITTLEFEEDBACKSTARFILL
                                      : TypesIcon.LITTLEFEEDBACKSTARBORDER
                                  }
                                  width={px(15)}
                                  height={px(15)}
                                  viewBox="0 0 15 15"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="flex-column flex" key={item_?.id}>
                        {createFeedbackButtonIcons.map((item, index) => (
                          <>
                            {((index === 0 && item_.positiveText !== '') ||
                              (index === 1 && item_.negativeText !== '')) && (
                              <div
                                className="flex flex-row items-center"
                                style={{
                                  gap: px(17),
                                  marginBottom: px(8),
                                  marginTop: px(index === 1 ? 18 : 20),
                                }}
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
                                <p
                                  className="font-normal"
                                  style={{ fontSize: px(20), lineHeight: px(27) }}
                                >
                                  {item.title}
                                </p>
                              </div>
                            )}
                            <div style={{ marginTop: px(-5) }}>
                              {index === 0 ? (
                                <TruncatedComponent
                                  text={item_.positiveText}
                                  style={{ fontSize: px(20), lineHeight: px(27), fontWeight: 300 }}
                                />
                              ) : (
                                <TruncatedComponent
                                  text={item_.negativeText}
                                  style={{ fontSize: px(20), lineHeight: px(27), fontWeight: 300 }}
                                />
                              )}
                            </div>
                          </>
                        ))}
                      </div>
                    </div>
                  );
              })}
            </div>
          </>
        ) : (
          <>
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
                        ? setFeedback({
                            ...feedback,
                            goodFeedback: capitalizeFirstLetter(e.target.value),
                          })
                        : setFeedback({
                            ...feedback,
                            badFeedback: capitalizeFirstLetter(e.target.value),
                          })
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
              disabled={isRatingListFull}
              onClick={() => setShowSend(true)}
            >
              Отправить
            </Button>
            {reviews?.map(item => item.profile.id)?.includes(profile?.id) ? (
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
            ) : null}
          </>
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
            await dispatch(
              deleteObjectFeedback({
                eventId: state?.eventId || object?.id,
                profileId: profile?.id,
              }),
            );
            await dispatch(getObjectFeedback({ id: state?.eventId || object?.id }));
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

export default FeedbackPage;
