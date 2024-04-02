/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable unicorn/prefer-spread */
// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import {
  createCompetitionNews,
  deleteCompetitionNews,
  getCompetitionCabinet,
  updateCompetitionNews,
} from '../../actions/competition';
import { getEvent } from '../../actions/event';
import {
  createGuideNews,
  deleteGuideNews,
  getGuideCabinet,
  updateGuideNews,
} from '../../actions/guide';
import { addNews, deleteNews, updateNews } from '../../actions/news';
import { Button, PeriodDatepicker } from '../../components';
import { getDaysInMonth, selectionsDate, timeDate } from '../../constants/Component';
import { /* getMonth, */ toISO8601 } from '../../constants/Function';
import { px } from '../../constants/Px';
import { BackButton, DynamicImageSlider, Textarea } from '../../new-architecture/shared';
import { capitalizeFirstLetter } from '../../new-architecture/utils';
import { urlToBlob } from '../../new-architecture/utils/blob';
import { authActiveIdSelector, authActiveType } from '../../selectors/auth';
import { competitionNewsSelector, competitionSelector } from '../../selectors/competition';
import { eventObjectSelector, newsObjectSelector } from '../../selectors/get-event';
import { guideNewsSelector, guideSelector } from '../../selectors/guide';

export const ObjectNewsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const activeType = useSelector(authActiveType);
  const data = useSelector(
    activeType === 'competition' || activeType === 'administeredCompetition'
      ? competitionSelector
      : activeType === 'object' || activeType === 'administeredObject'
        ? eventObjectSelector
        : guideSelector,
  );
  const news = useSelector(
    activeType === 'competition' || activeType === 'administeredCompetition'
      ? competitionNewsSelector
      : activeType === 'object' || activeType === 'administeredObject'
        ? newsObjectSelector
        : guideNewsSelector,
  );
  const navigate = useNavigate();

  const id = useSelector(authActiveIdSelector);

  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [showPicker, setShowPicker] = useState(false);
  const [pickerId, setPickerId] = useState(1);

  const [imgArray, setImgArray] = useState(news);

  const [images, setImages] = useState(
    news?.map((item, key) => ({
      src: item.images.slice().sort((a, b) => a.id - b.id)[item.images.length - 1].url,
      key,
    })),
  );

  useEffect(() => {
    setImgArray(news);
    setImages(
      news?.map((item, key) => ({
        src: item.images.slice().sort((a, b) => a.id - b.id)[item.images.length - 1].url,
        key,
      })),
    );
  }, [news]);

  const getMonth = month =>
    month === '01'
      ? 'Январь'
      : month === '02'
        ? 'Февраль'
        : month === '03'
          ? 'Март'
          : month === '04'
            ? 'Апрель'
            : month === '05'
              ? 'Май'
              : month === '06'
                ? 'Июнь'
                : month === '07'
                  ? 'Июль'
                  : month === '08'
                    ? 'Август'
                    : month === '09'
                      ? 'Сентябрь'
                      : month === '10'
                        ? 'Октябрь'
                        : month === '11'
                          ? 'Ноябрь'
                          : 'Декабрь';

  const getNextMonth = month =>
    month === 'Январь'
      ? 'Февраль'
      : month === 'Февраль'
        ? 'Март'
        : month === 'Март'
          ? 'Апрель'
          : month === 'Апрель'
            ? 'Май'
            : month === 'Май'
              ? 'Июнь'
              : month === 'Июнь'
                ? 'Июль'
                : month === 'Июль'
                  ? 'Август'
                  : month === 'Август'
                    ? 'Сентябрь'
                    : month === 'Сентябрь'
                      ? 'Октябрь'
                      : month === 'Октябрь'
                        ? 'Ноябрь'
                        : month === 'Ноябрь'
                          ? 'Декабрь'
                          : 'Январь';

  const [time, setTime] = useState({
    hour: data?.startsAt ? data?.startsAt.slice(16, 21) : `${hour}:00` || '1',
  });

  const [startDate, setStartDate] = useState({
    day: data?.startsAt ? data?.startsAt.slice(8, 10) : `${currentDay}` || '1',
    month: data?.startsAt
      ? getMonth(data?.startsAt.slice(5, 7))
      : selectionsDate?.month[currentMonth] || 'Январь',
    year: data?.startsAt ? data?.startsAt.slice(0, 4) : `${currentYear}` || '2024',
  });

  const [endTime, setEndTime] = useState({
    hour: data?.endsAt ? data?.endsAt.slice(16, 21) : `${hour}:00` || '1',
  });

  const [endDate, setEndDate] = useState({
    day: data?.endsAt ? data?.endsAt.slice(8, 10) : `${currentDay}` || '1',
    month: data?.endsAt
      ? getMonth(data?.endsAt.slice(5, 7))
      : getNextMonth(selectionsDate?.month[currentMonth]) || 'Январь',
    year: data?.endsAt
      ? data?.endsAt.slice(0, 4)
      : `${selectionsDate?.month[currentMonth] === 'Декабрь' ? currentYear + 1 : currentYear}` ||
        '2024',
  });

  const [inputsData, setInputsData] = useState({
    title: (news && news[index]?.title) || '',
    subtitle: (news && news[index]?.subtitle) || '',
    body: (news && news[index]?.body) || '',
  });

  const setInputsDataProperty = property =>
    news?.find(
      item =>
        `${item?.images.slice().sort((a, b) => a.id - b.id)[item?.images.length - 1]?.url}` ===
        images[index]?.src,
    )?.[property] ||
    news?.find(
      item =>
        `${process.env.REACT_APP_STATIC_URL}${
          item?.images.slice().sort((a, b) => a.id - b.id)[item?.images.length - 1]?.url
        }` === images[index]?.src,
    )?.[property] ||
    '';

  useEffect(
    () =>
      setInputsData({
        title: (news && news[index]?.title) || '',
        subtitle: (news && news[index]?.subtitle) || '',
        body: (news && news[index]?.body) || '',
      }),
    [index, news],
  );

  useEffect(() => {
    setInputsData({
      title: setInputsDataProperty('title'),
      subtitle: setInputsDataProperty('subtitle'),
      body: setInputsDataProperty('body'),
    });
  }, [JSON.stringify(images), index]);

  const longTerm = () => {
    setTime({ hour: `${hour}:00` });
    setEndTime({ hour: `${hour}:00` });
    setStartDate({
      day: `${currentDay}`,
      month: selectionsDate?.month[currentMonth],
      year: `${currentYear}`,
    });
    setEndDate({
      day: `${currentDay}`,
      month: getNextMonth(selectionsDate?.month[currentMonth]),
      year: `${selectionsDate?.month[currentMonth] === 'Декабрь' ? currentYear + 1 : currentYear}`,
    });
  };

  const openPicker = value => {
    setPickerId(value);
    setShowPicker(true);
  };

  const del = async () => {
    await dispatch(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? deleteCompetitionNews({ id: news[index]?.id })
        : activeType === 'object' || activeType === 'administeredObject'
          ? deleteNews({ id: news[index]?.id })
          : deleteGuideNews({ id: news[index]?.id }),
    );
    await dispatch(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? getCompetitionCabinet({ id })
        : activeType === 'object' || activeType === 'administeredObject'
          ? getEvent({ id })
          : getGuideCabinet({ id }),
    );
  };

  const handleDelete = () => {
    del();
  };

  const handleClear = () => {
    setInputsData({
      title: '',
      subtitle: '',
      body: '',
      startsAt: '',
      endsAt: '',
    });

    setTime({
      hour: `${hour}:00` || '1',
    });

    setStartDate({
      day: `${currentDay}` || '1',
      month: selectionsDate?.month[currentMonth] || 'Январь',
      year: `${currentYear}` || '2023',
    });

    setEndTime({
      hour: `${hour}:00` || '1',
    });

    setEndDate({
      day: `${currentDay}` || '1',
      month: selectionsDate?.month[currentMonth] || 'Январь',
      year: `${currentYear}` || '2023  ',
    });
  };

  const datePickerArray = [
    {
      singleItem: true,
      title: 'Время',
      data: timeDate,
      pickerValue: time,
      setPickerValue: setTime,
      date: undefined,
    },
    {
      singleItem: false,
      title: 'Календарь. Период',
      data: {
        ...selectionsDate,
        day: selectionsDate?.day?.slice(
          0,
          1 + getDaysInMonth(startDate?.year, getMonth(startDate?.month)),
        ),
      },
      pickerValue: startDate,
      setPickerValue: setStartDate,
      date: undefined,
    },
    {
      singleItem: true,
      title: 'Время',
      data: timeDate,
      pickerValue: endTime,
      setPickerValue: setEndTime,
    },
    {
      singleItem: false,
      title: 'Календарь. Период',
      data: {
        ...selectionsDate,
        day: selectionsDate?.day?.slice(
          0,
          1 + getDaysInMonth(endDate?.year, getMonth(endDate?.month)),
        ),
      },
      pickerValue: endDate,
      setPickerValue: setEndDate,
    },
  ];

  useEffect(() => {
    dispatch(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? getCompetitionCabinet({ id })
        : activeType === 'object' || activeType === 'administeredObject'
          ? getEvent({ id })
          : getGuideCabinet({ id }),
    );
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const getTimeParam = (property, sliceFrom, sliceTo, param, isMonth) =>
    imgArray[index]?.[property] &&
    news?.find(
      item =>
        item?.images[item?.images.length - 1]?.url === images[index]?.src ||
        `${process.env.REACT_APP_STATIC_URL}${item?.images[item?.images.length - 1]?.url}` ===
          images[index]?.src,
    )?.[property]
      ? isMonth
        ? getMonth(
            news
              ?.find(
                item =>
                  item?.images[item?.images.length - 1]?.url === images[index]?.src ||
                  `${process.env.REACT_APP_STATIC_URL}${
                    item?.images[item?.images.length - 1]?.url
                  }` === images[index]?.src,
              )
              ?.[property]?.slice(sliceFrom, sliceTo),
          )
        : new Date(
            news?.find(
              item =>
                item?.images[item?.images.length - 1]?.url === images[index]?.src ||
                `${process.env.REACT_APP_STATIC_URL}${
                  item?.images[item?.images.length - 1]?.url
                }` === images[index]?.src,
            )?.[property],
          )
            ?.toString()
            ?.slice(sliceFrom, sliceTo)
      : param;

  useEffect(() => {
    if (index !== null && index !== undefined && imgArray) {
      setTime({ hour: getTimeParam('startsAt', 16, 21, `${hour}:00`) });
      setEndTime({ hour: getTimeParam('endsAt', 16, 21, `${hour}:00`) });
      setStartDate({
        day: getTimeParam('startsAt', 8, 10, `${currentDay}`),
        month: getTimeParam('startsAt', 5, 7, selectionsDate?.month[currentMonth], true),
        year: getTimeParam('startsAt', 11, 15, `${currentYear}`),
      });
      setEndDate({
        day: getTimeParam('endsAt', 8, 10, `${currentDay}`),
        month: getTimeParam('endsAt', 5, 7, selectionsDate?.month[currentMonth], true),
        year: getTimeParam('endsAt', 11, 15, `${currentYear}`),
      });
    }
  }, [index, imgArray]);

  const handleSave = async () => {
    const getAppendedData = (property, i, image) =>
      i === index
        ? property === 'startsAt' || property === 'endsAt'
          ? toISO8601(
              property === 'startsAt' ? startDate : endDate,
              property === 'startsAt' ? time : endTime,
            )
          : inputsData?.[property]
        : news?.find(
            item =>
              item?.images[item?.images.length - 1]?.url === image?.src ||
              `${process.env.REACT_APP_STATIC_URL}${item?.images[item?.images.length - 1]?.url}` ===
                image?.src,
          )?.[property] || inputsData?.[property];

    if (news && news[index]?.id && images[index].src) {
      for (const [i, image] of images.entries()) {
        const formData = new FormData();
        formData.append('title', getAppendedData('title', i, image));
        formData.append('subtitle', getAppendedData('subtitle', i, image));
        formData.append('body', getAppendedData('body', i, image));
        formData.append('priority', i);
        formData.append('eventId', id);
        formData.append('guideId', id);
        formData.append('competitionId', id);
        formData.append('startsAt', getAppendedData('startsAt', i, image));
        formData.append('endsAt', getAppendedData('endsAt', i, image));
        const newsId = news?.find(
          item =>
            item?.images[item?.images.length - 1]?.url === image?.src ||
            `${process.env.REACT_APP_STATIC_URL}${item?.images[item?.images.length - 1]?.url}` ===
              image?.src,
        )?.id;
        if (newsId)
          await dispatch(
            activeType === 'competition' || activeType === 'administeredCompetition'
              ? updateCompetitionNews({
                  data: formData,
                  id: newsId,
                })
              : activeType === 'object' || activeType === 'administeredObject'
                ? updateNews({
                    data: formData,
                    id: newsId,
                  })
                : updateGuideNews({
                    data: formData,
                    id: newsId,
                  }),
          );
        else {
          formData.append('files', await urlToBlob(image.src));
          const { payload } = await dispatch(
            activeType === 'competition' || activeType === 'administeredCompetition'
              ? createCompetitionNews(formData)
              : activeType === 'object' || activeType === 'administeredObject'
                ? addNews(formData)
                : createGuideNews(formData),
          );
        }
      }
    } else {
      const formData = new FormData();
      formData.append('files', await urlToBlob(images[index].src));
      formData.append('title', inputsData.title);
      formData.append('subtitle', inputsData.subtitle);
      formData.append('body', inputsData.body);
      formData.append('startsAt', toISO8601(startDate, time));
      formData.append('endsAt', toISO8601(endDate, endTime));
      formData.append('competitionId', id);
      formData.append('guideId', id);
      formData.append('eventId', id);
      formData.append('priority', index);
      await dispatch(
        activeType === 'competition' || activeType === 'administeredCompetition'
          ? createCompetitionNews(formData)
          : activeType === 'object' || activeType === 'administeredObject'
            ? addNews(formData)
            : createGuideNews(formData),
      );
    }
    dispatch(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? getCompetitionCabinet({ id })
        : activeType === 'object' || activeType === 'administeredObject'
          ? getEvent({ id })
          : getGuideCabinet({ id }),
    );
    navigate(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? '/user-competition'
        : activeType === 'object' || activeType === 'administeredObject'
          ? '/user-object'
          : '/user-guide',
    );
  };

  return (
    <div className="global-container ">
      <main>
        <BackButton
          onClick={() =>
            navigate(
              activeType === 'competition' || activeType === 'administeredCompetition'
                ? '/user-competition'
                : activeType === 'object' || activeType === 'administeredObject'
                  ? '/user-object'
                  : '/user-guide',
            )
          }
        />
        <div
          style={{
            marginTop: px(25),
          }}
        >
          <div
            style={{
              paddingLeft: px(15),
              paddingRight: px(15),
              paddingBottom: px(20),
            }}
          >
            <p
              style={{
                fontSize: px(32),
                lineHeight: px(32),
              }}
              className="whitespace-pre-wrap  font-light"
            >
              {`Новости.\nСобытия. Акции`}
            </p>

            <p
              className="whitespace-pre-wrap  font-normal"
              style={{ fontSize: px(15), lineHeight: px(20), paddingTop: px(5) }}
            >
              {`Работа с сервисом будет возможна,\nесли Вы заполните все формы`}
            </p>
          </div>

          <DynamicImageSlider
            withText
            clearText={handleClear}
            items={news?.map(item => ({
              src: `${process.env.REACT_APP_STATIC_URL}${
                item?.images.slice().sort((a, b) => a.id - b.id)[item?.images.length - 1]?.url
              }`,
            }))}
            onSwipe={setIndex}
            onChange={setImages}
            crop={{ width: 270, height: 290 }}
          />

          <div
            style={{
              paddingLeft: px(15),
              paddingRight: px(15),
              paddingBottom: px(10),
              paddingTop: px(25),
            }}
          >
            <div
              style={{
                paddingBottom: px(20),
              }}
            >
              <p
                className="font-normal"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
              >
                Логотип. Открытка, ...
              </p>
              <p
                className="font-normal"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
              >
                Редактируйте по вашему усмотрению
              </p>
            </div>

            <Textarea
              maxLength={36}
              placeholder={`Введите текст не более\n36 знаков`}
              title="1. Заголовок на обложке"
              textareaHight={px(90)}
              style={{
                height: px(130),
                marginBottom: px(10),
                paddingTop: px(4),
                paddingLeft: px(18),
                paddingRight: px(18),
              }}
              value={inputsData.title}
              onChange={title =>
                setInputsData({ ...inputsData, title: capitalizeFirstLetter(title) })
              }
            />
            <Textarea
              maxLength={40}
              placeholder={`Введите текст не более\n40 знаков`}
              title="2. Подзаголовок"
              textareaHight={px(90)}
              style={{
                height: px(130),
                marginBottom: px(10),
                paddingTop: px(4),
                paddingLeft: px(18),
                paddingRight: px(18),
              }}
              value={inputsData.subtitle}
              onChange={subtitle =>
                setInputsData({ ...inputsData, subtitle: capitalizeFirstLetter(subtitle) })
              }
            />
            <Textarea
              maxLength={600}
              placeholder="Введите текст не более 600 знаков"
              title="3. Текст новости"
              textareaHight={px(90)}
              style={{
                height: px(130),
                paddingTop: px(4),
                paddingLeft: px(18),
                paddingRight: px(18),
              }}
              value={inputsData.body}
              onChange={body => setInputsData({ ...inputsData, body: capitalizeFirstLetter(body) })}
            />
          </div>
        </div>
        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
            paddingTop: px(17),
          }}
        >
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="font-normal"
          >
            Срок действия
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              paddingBottom: px(10),
            }}
            className="font-normal"
          >
            Активность новости не более 30 дней
          </p>
          <PeriodDatepicker
            time={time}
            datePickerArray={datePickerArray}
            startDate={startDate}
            endTime={endTime}
            endDate={endDate}
            openPicker={openPicker}
            gap={14}
            show={showPicker}
            setShow={setShowPicker}
            id={pickerId}
            paddingBottom={13}
          />
          <Button
            className="w-full cursor-pointer border-[1px] border-solid border-[#dddddd]"
            marginTop={35}
            height={60}
            borderRadius={0}
            onClick={handleSave}
            disabled={
              inputsData.body === '' ||
              inputsData.title === '' ||
              inputsData.subtitle === '' ||
              !images[index]?.src
            }
          >
            Применить
          </Button>
          <div
            style={{
              marginTop: px(20),
              paddingBottom: px(80),
            }}
            className="flex justify-between"
          >
            <div
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="cursor-pointer font-normal text-[#0A84FE]"
              onClick={() => {
                longTerm();
              }}
              onKeyDown={() => {}}
            >
              Продлить
            </div>
            <div
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal text-[#FA0303]"
              onClick={() => {
                handleDelete();
              }}
              onKeyDown={() => {
                handleDelete();
              }}
            >
              Удалить новость
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
