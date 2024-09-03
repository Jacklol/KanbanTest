/* eslint-disable no-unsafe-optional-chaining */
import { createGuideFeedback, deleteGuideReview, getGuideReview } from '@actions/guide';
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
  createGuideFeedbackPage,
  profileTypes,
  userCardMonthDate,
} from '@constants/Component';
import { authActiveType } from '@selectors/auth';
import { guideReviewSelector } from '@selectors/guide';
import { profileSelector } from '@selectors/profile';
import { TypesIcon } from '@types/TypesIcon';
import { capitalizeFirstLetter, px } from '@utils';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { useGuide } from '../hooks';
import COLORS from '@/new-architecture/theme/colors';

const STARS = [1, 2, 3, 4, 5];

export const FeedbackPage = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);
  const reviews = useSelector(guideReviewSelector);
  const [showSend, setShowSend] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const navigate = useNavigate();
  const activeType = useSelector(authActiveType);
  const [isLoading, setIsLoading] = useState(false);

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

  const onSubmit = async e => {
    setShowSend(false);
    setIsLoading(true);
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
      await dispatch(getGuideReview({ id: cabinet?.id }));
      navigate(-1);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const isGuideType = useMemo(
    () => activeType === profileTypes.GUIDE || activeType === profileTypes.ADMINISTERED_GUIDE,
    [activeType],
  );

  useEffect(() => {
    if (cabinet?.id && isGuideType === true) {
      setIsLoading(true);
      dispatch(getGuideReview({ id: cabinet?.id })).then(() => setIsLoading(false));
    }
  }, [cabinet?.id, dispatch, isGuideType]);

  return (
    <>
      {isLoading === true ? <LoaderComponent /> : null}
      <Main
        feedback
        title="Оценка"
        fontSize={32}
        lineHeight={43}
        light
        withUserId={cabinet?.id}
        paddingTop={1}
        paddingBottom={60}
        banner
      >
        {isGuideType === true ? null : (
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
                  {STARS.map(e => (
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

        {isGuideType === true ? (
          <div
            className="flex-column flex"
            style={{ gap: px(10), marginTop: px(36), marginBottom: px(20) }}
          >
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
                  {STARS.map(e => (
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
        ) : null}

        {isGuideType === true ? null : (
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
        )}

        {isGuideType === true
          ? reviews?.map(item_ => {
              if (item_.positiveText !== '' || item_.negativeText !== '')
                return (
                  <div key={item_?.id} style={{ marginBottom: px(10) }}>
                    {(item_.positiveText !== '' || item_.negativeText !== '') && (
                      <div
                        className="flex flex-row"
                        style={{
                          paddingBottom: px(0),
                          gap: px(10),
                        }}
                      >
                        <div
                          style={{
                            paddingTop: px(5),
                          }}
                        >
                          {item_?.profile?.avatar?.url ? (
                            <img
                              className="rounded-[50%]"
                              src={`${import.meta.env?.VITE_REACT_APP_STATIC_URL}${item_?.profile?.avatar?.url}`}
                              alt="user"
                              style={{
                                width: px(60),
                                height: px(60),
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
                              lineHeight: px(26),
                              width: px(185),
                            }}
                          >
                            {item_?.profile?.name}
                          </p>
                          <div className="flex" style={{ gap: px(13) }}>
                            <p
                              className="font-normal"
                              style={{
                                fontSize: px(15),
                                lineHeight: px(20),
                              }}
                            >
                              {new Date(item_?.createdAt).toString().slice(15, 21)}
                            </p>
                            <p
                              className="font-normal"
                              style={{
                                fontSize: px(15),
                                lineHeight: px(20),
                              }}
                            >
                              {`${new Date(item_?.createdAt).getDate()} ${userCardMonthDate[new Date(item_?.createdAt).getMonth()].toLowerCase()}`}
                            </p>
                          </div>
                          <div className="flex flex-row" style={{ gap: px(4.7) }}>
                            {[1, 2, 3, 4, 5].map(e => (
                              <Icon
                                key={e}
                                type={
                                  item_?.totalRating >= e - 0.5
                                    ? TypesIcon.LITTLEFEEDBACKSTARFILL
                                    : TypesIcon.LITTLEFEEDBACKSTARBORDER
                                }
                                width={px(15)}
                                height={px(16)}
                                viewBox="0 0 15 16"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="flex-column flex" key={item_?.id}>
                      {createFeedbackButtonIcons.map((item, index) => (
                        <>
                          {(index === 0 && item_.positiveText !== '') ||
                          (index === 1 && item_.negativeText !== '') ? (
                            <div
                              className="flex flex-row items-center"
                              style={{ gap: px(17), marginBottom: px(10), marginTop: px(10) }}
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
                          ) : null}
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
                        </>
                      ))}
                    </div>
                  </div>
                );
            })
          : null}

        {isGuideType === true ? null : (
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
        )}

        {reviews?.map(item => item.profileId)?.includes(profile?.id) && !isGuideType ? (
          <button
            type="button"
            onClick={() => setShowDelete(true)}
            className="w-full"
            style={{
              marginTop: px(20),
              fontSize: px(15),
              lineHeight: px(20),
              color: COLORS.blueVivid,
              textAlign: 'center',
            }}
          >
            Очистить свои прошлые оценки
          </button>
        ) : null}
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
            await dispatch(deleteGuideReview({ guideId: cabinet?.id }));
            await dispatch(getGuideReview({ id: cabinet?.id }));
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
