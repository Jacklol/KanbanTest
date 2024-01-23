// eslint-disable-next-line import/no-extraneous-dependencies
import { debounce } from 'lodash';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { getEvent } from '../../actions/event';
import { addNews, deleteNews, updateNews } from '../../actions/news';
import {
  Button,
  HeaderColorBack,
  ObjectNameObjectDescriptionPage,
  PeriodDatepicker,
  StyledShema,
} from '../../components';
import { Modal, useModal } from '../../components/portals';
import { SingleSlider } from '../../components/single-slider';
import { StateContext } from '../../components/state-provider';
import {
  getDaysInMonth,
  objectNewsPage,
  selectionsDate,
  timeDate,
} from '../../constants/Component';
import { /* getMonth, */ toISO8601 } from '../../constants/Function';
import { px } from '../../constants/Px';
import { authActiveIdSelector } from '../../selectors/auth';
import { eventObjectSelector, newsObjectSelector } from '../../selectors/get-event';

export const ObjectNewsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const { show, handleClose } = useContext(StateContext);
  const data = useSelector(eventObjectSelector);
  const navigate = useNavigate();
  const [croppedImage, setCroppedImage] = useState();
  const [filesSrc, setFilesSrc] = useState();

  const id = useSelector(authActiveIdSelector);

  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [showPicker, setShowPicker] = useState(false);
  const [pickerId, setPickerId] = useState(1);
  const news = useSelector(newsObjectSelector);

  const [imgArray, setImgArray] = useState(news);

  const [tempImg, setTempImg] = useState();

  useEffect(() => {
    setImgArray(news);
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

  const {
    isOpen: imageGalery,
    openModal: openImageGalery,
    closeModal: closeImageGalery,
  } = useModal();

  /* function parseISO8601WithTimezone(dateString, timezoneOffset) {
    const date = new Date(dateString);
    const offsetInMillis = timezoneOffset * 60 * 60 * 1000;
    const adjustedDate = new Date(date.getTime() + offsetInMillis);
    return adjustedDate;
  } */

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
      : selectionsDate?.month[currentMonth] || 'Январь',
    year: data?.endsAt ? data?.endsAt.slice(0, 4) : `${currentYear}` || '2024',
  });

  const [inputsData, setInputsData] = useState({
    title: data?.title,
    subtitle: data?.subtitle,
    body: data?.body,
  });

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

  /*   const updatedNameAndDescription = () => {
    setInputsData(inputData => {
      dispatch(
        addNews({
          eventId: id,
          title: inputData?.title,
          subtitle: inputData?.subtitle,
          body: inputData?.body,
          startsAt: inputData?.startsAt,
          endsAt: inputData?.endsAt,
          files: data?.ball,
        }),
      );
      return inputData;
    });
  }; */

  /*   const updateNameAndDescription = useCallback(
    debounce(() => updatedNameAndDescription(), 2000),
    [],
  ); */

  const del = async () => {
    await dispatch(deleteNews({ id: news[index]?.id }));
    await dispatch(getEvent({ id }));
  };

  const handleDelete = () => {
    del();
  };

  /* const handleClear = () => {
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
  }; */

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
    dispatch(getEvent({ id }));
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (index !== null && index !== undefined && imgArray) {
      setInputsData({
        title: imgArray[index]?.title,
        subtitle: imgArray[index]?.subtitle,
        body: imgArray[index]?.body,
      });
      /* parseISO8601WithTimezone(data?.startsAt.slice(16, 21)) */
      setTime({
        hour: imgArray[index]?.startsAt
          ? new Date(imgArray[index]?.startsAt).toString().slice(16, 21)
          : `${hour}:00` || '1',
      });
      setEndTime({
        hour: imgArray[index]?.endsAt
          ? new Date(imgArray[index]?.endsAt).toString().slice(16, 21)
          : `${hour}:00` || '1',
      });
      setStartDate({
        day: imgArray[index]?.startsAt
          ? new Date(imgArray[index]?.startsAt).toString().slice(8, 10)
          : `${currentDay}` || '1',
        month: imgArray[index]?.startsAt
          ? getMonth(imgArray[index]?.startsAt.slice(5, 7))
          : selectionsDate?.month[currentMonth] || 'Январь',
        year: imgArray[index]?.startsAt
          ? imgArray[index]?.startsAt.slice(0, 4)
          : `${currentYear}` || '2024',
      });
      setEndDate({
        day: imgArray[index]?.endsAt
          ? new Date(imgArray[index]?.endsAt).toString().slice(8, 10)
          : `${currentDay}` || '1',
        month: imgArray[index]?.endsAt
          ? getMonth(imgArray[index]?.endsAt.slice(5, 7))
          : selectionsDate?.month[currentMonth] || 'Январь',
        year: imgArray[index]?.endsAt
          ? imgArray[index]?.endsAt.slice(0, 4)
          : `${currentYear}` || '2024',
      });
    }
  }, [index, imgArray]);

  console.log('time: ', croppedImage);

  /* const hadleSave = async (imageId, croppedImg) => {
    if (croppedImg) {
      const formDateFile = new FormData();
      formDateFile.append('files', croppedImg);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('eventId', id);
      
      const { payload } = await dispatch(addAttachment(formDateFile));
      if (payload?.status === 201) {
        handleNavigateObject();
      }
    } else {
      const formDateFile = new FormData();
      formDateFile.append('title', inputsData?.title);
      dispatch(updateAttachment({ data: formDateFile, id: schema[ind]?.id }));
    }
  }; */

  const checkDisabled = () => {
    if (index === news?.length) return !croppedImage || !inputsData?.title || !inputsData?.subtitle || !inputsData?.body;
      else return !inputsData?.title || !inputsData?.subtitle || !inputsData?.body;
  };

  const hadleSave = async () => {
    if (croppedImage) {
      const formDateFile = new FormData();
      formDateFile.append('files', croppedImage);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('subtitle', inputsData?.subtitle);
      formDateFile.append('body', inputsData?.body);
      formDateFile.append('startsAt', toISO8601(startDate, time));
      formDateFile.append('endsAt', toISO8601(endDate, endTime));
      formDateFile.append('eventId', id);
      /* formDateFile.append('type', type); */
      await dispatch(addNews(formDateFile));
      setCroppedImage();
      setFilesSrc();
      // dispatch(updateAttachment({ data: formDateFile, id: imageId }));
      handleClose();
    } else {
      const formDateFile = new FormData();
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('subtitle', inputsData?.subtitle);
      formDateFile.append('body', inputsData?.body);
      formDateFile.append('startsAt', toISO8601(startDate, time));
      formDateFile.append('endsAt', toISO8601(endDate, endTime));
      formDateFile.append('eventId', id);
      await dispatch(updateNews({ id: news[index]?.id, data: formDateFile }));
      handleClose();
    }
    await dispatch(getEvent({ id }));
  };

  /* useEffect(() => {
    const blobToBase64 = blob => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Promise(resolve => {
        reader.onloadend = () => {
          resolve(reader.result);
        };
      });
    };
    if (croppedImage)
      blobToBase64(croppedImage).then(res => {
        setTempImg(res);
      });
  }, [croppedImage]); */

  useEffect(() => {
    if (tempImg)
      setImgArray(
        [
          ...news,
          {
            title: '',
            subtitle: '',
            body: '',
            images: [{ id: news.length, src: tempImg, type: 'SCHEMA', title: '' }],
          },
        ].filter(item => item.type !== 'blueBg'),
      );
  }, [tempImg]);

  return (
    <div className="global-container ">
      <main>
        <div>
          <Modal
            isOpen={imageGalery}
            onClose={() => {
              closeImageGalery();
            }}
          >
            {/* <StyledSchema
              index={index}
              data={data?.EventNews}
              hadleSave={hadleSave}
              setIndex={setIndex}
            /> */}
            <StyledShema
              news
              setTempImg={setTempImg}
              setIndex={setIndex}
              images={news}
              setInputsData={setInputsData}
              /* id={id}
              index={6} */
              setCroppedImage={setCroppedImage}
              setFilesSrc={setFilesSrc}
              filesSrc={filesSrc}
            />
          </Modal>
        </div>
        <div className="fixed top-0 z-10 w-full bg-[white]">
          <HeaderColorBack onClick={() => navigate('/user-object')} />
        </div>
        <div
          style={{
            marginTop: px(79),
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
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {`Создавайте и Привлекайте.\nСамая важная часть вашего мира`}
            </p>
          </div>

          {/* <Slider
            images={
              tempImgArr?.length === 0
                ? [{ id: undefined, src: '', type: 'blueBg' }]
                : tempImgArr?.map(item => ({ id: 1, src: item, type: 'GALLERY' }))
            }
            images={
              imgArray?.length === 0
                ? [{ id: undefined, src: '', type: 'blueBg' }]
                : imgArray?.map(item => ({
                    id: item.images.id,
                    src: item?.images[0]?.url
                      ? `${process.env.REACT_APP_STATIC_URL}${item?.images[0]?.url}`
                      : item?.images[0]?.src,
                    type: 'GALLERY',
                  }))
            }
            sliderInRegistrationCard
            index={index}
            setIndex={setIndex}
            gallery
            openModal={openImageGalery}
            setStyledComponent={setStyledComponent}
            setAddSlide={setAddSlide}
          /> */}

          <SingleSlider
            tempImg={tempImg}
            images={
              imgArray?.length === 0
                ? [{ id: undefined, src: '', type: 'blueBg' }]
                : imgArray?.map(item => ({
                    id: item.images.id,
                    src: item?.images[0]?.url
                      ? `${process.env.REACT_APP_STATIC_URL}${item?.images[0]?.url}`
                      : item?.images[0]?.src,
                    type: 'GALLERY',
                  }))
            }
            /* images={imgArray} */
            handleShow={openImageGalery}
            index={index}
            setIndex={setIndex}
            setInputsData={setInputsData}
            news
          />

          <ObjectNameObjectDescriptionPage
            setInputsData={setInputsData}
            inputsData={inputsData}
            data={objectNewsPage}
            /* update={updateNameAndDescription} */
          />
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
            Действие новости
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
            marginTop={40}
            height={60}
            borderRadius={0}
            onClick={hadleSave}
            disabled={checkDisabled()}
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
