// eslint-disable-next-line import/no-extraneous-dependencies
import { debounce } from 'lodash';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useParams } from 'react-router';

import { getEvent } from '../../actions/event';
import { addNews } from '../../actions/news';
import {
  Button,
  GalleryObjectDescription,
  HeaderColorBack,
  ObjectNameObjectDescriptionPage,
  PeriodDatepicker,
  RoundedButton,
  Slider,
  StyledAttachment,
  StyledSchema,
  StyledShema,
} from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import { StateContext } from '../../components/state-provider';
import {
  getDaysInMonth,
  objectNewsGallery,
  objectNewsPage,
  selectionsDate,
  timeDate,
} from '../../constants/Component';
import { getMonth, toISO8601 } from '../../constants/Function';
import { px } from '../../constants/Px';
import { eventObjectSelector, newsObjectSelector } from '../../selectors/get-event';
import { TypesIcon } from '../../types/TypesIcon';

export const ObjectNewsPage = ({ id = 30 }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const { show, handleClose } = useContext(StateContext);
  const data = useSelector(eventObjectSelector);
  const [croppedImage, setCroppedImage] = useState();
  const [filesSrc, setFilesSrc] = useState();

  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [showPicker, setShowPicker] = useState(false);
  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [pickerId, setPickerId] = useState(1);
  const [styledComponent, setStyledComponent] = useState('Gallery');
  const [addSlide, setAddSlide] = useState(false);
  const news = useSelector(newsObjectSelector);

  const [imgArray, setImgArray] = useState(news);

  const [tempImg, setTempImg] = useState();

  useEffect(() => {
    setImgArray(news);
  }, [news]);

  console.log('imgArray', imgArray);

  const {
    isOpen: imageGalery,
    openModal: openImageGalery,
    closeModal: closeImageGalery,
  } = useModal();

  const [time, setTime] = useState({
    hour: `${hour}:00` || '1',
  });

  const [startDate, setStartDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [endTime, setEndTime] = useState({
    hour: `${hour}:00` || '1',
  });

  const [endDate, setEndDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023  ',
  });

  const [inputsData, setInputsData] = useState({
    title: data?.title,
    subtitle: data?.subtitle,
    body: data?.body,
    startsAt: data?.startsAt,
    endsAt: data?.endsAt,
  });

  console.log('inputsData', inputsData);

  function scrollHandler() {
    if (window.scrollY > scrollValue && scrollValue > 500) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setScrollValue(window.scrollY);
  }

  const openPicker = value => {
    setPickerId(value);
    setShowPicker(true);
  };

  const updatedNameAndDescription = () => {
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
  };

  const updateNameAndDescription = useCallback(
    debounce(() => updatedNameAndDescription(), 2000),
    [],
  );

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
    dispatch(getEvent({ id }));
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (index) setInputsData({
      title: imgArray[index]?.title,
      subtitle: imgArray[index]?.subtitle,
      body: imgArray[index]?.body,
    });
  }, [index]);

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

  window?.addEventListener('scroll', scrollHandler);

  const hadleSave = async (imageId, croppedImg, type) => {
    if (imageId) {
      const formDateFile = new FormData();
      formDateFile.append('files', croppedImage);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('subtitle', inputsData?.subtitle);
      formDateFile.append('body', inputsData?.body);
      formDateFile.append('startsAt', toISO8601(startDate, time));
      formDateFile.append('endsAt', toISO8601(endDate, endTime));
      formDateFile.append('eventId', data?.id);
      /* formDateFile.append('type', type); */
      dispatch(addNews(formDateFile));
      // dispatch(updateAttachment({ data: formDateFile, id: imageId }));
      handleClose();
    } else {
      const formDateFile = new FormData();
      formDateFile.append('files', croppedImg);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('subtitle', inputsData?.subtitle);
      formDateFile.append('body', inputsData?.body);
      formDateFile.append('startsAt', toISO8601(startDate, time));
      formDateFile.append('endsAt', toISO8601(endDate, endTime));
      formDateFile.append('eventId', data?.id);
      formDateFile.append('type', type);
      await dispatch(addNews(formDateFile));
      handleClose();
    }
  };

  useEffect(() => {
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
  }, [croppedImage]);

  useEffect(() => {
    if (tempImg)
      setImgArray(
        [...news, { title: '', subtitle: '', body: '', images: [{id: news.length, src: tempImg, type: 'SCHEMA', title: ''}] }].filter(
          item => item.type !== 'blueBg',
        ),
      );
  }, [tempImg]);

  return (
    <div className="global-container ">
      <main>
        <div>
          <Modal isOpen={imageGalery} onClose={() => {
            closeImageGalery();
            setIndex(news?.length);
            }}>
            {/* <StyledSchema
              index={index}
              data={data?.EventNews}
              hadleSave={hadleSave}
              setIndex={setIndex}
            /> */}
            <StyledShema
              news
              id={id}
              index={6}
              setCroppedImage={setCroppedImage}
              setFilesSrc={setFilesSrc}
              filesSrc={filesSrc}
            />
          </Modal>
        </div>
        <div className="fixed top-0 z-10 w-full bg-[white]">
          <HeaderColorBack onClick={() => {}} />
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

          <Slider
            /* images={
              tempImgArr?.length === 0
                ? [{ id: undefined, src: '', type: 'blueBg' }]
                : tempImgArr?.map(item => ({ id: 1, src: item, type: 'GALLERY' }))
            } */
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
          />

          {/* {data && (
            <GalleryObjectDescription
              data={objectNewsGallery}
              // title=" Логотип. Открытка, … "

              index={index}
              setIndex={setIndex}
            />
          )} */}
          <ObjectNameObjectDescriptionPage
            setInputsData={setInputsData}
            inputsData={inputsData}
            data={objectNewsPage}
            update={updateNameAndDescription}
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
              onClick={() => {}}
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
              onClick={() => {}}
              onKeyDown={() => {}}
            >
              Удалить новость
            </div>
          </div>
        </div>
        {/* <div
          id="scroll"
          style={{
            bottom: px(-8),
          }}
          className={` row  fixed  left-[51%] z-[1000] flex  -translate-x-1/2 -translate-y-1/2 transform items-center justify-center transition-all duration-200
             ${isVisible ? 'opacity-100' : 'opacity-0'} `}
        >
          <RoundedButton onClick={handleClear} bgShadow>
            <Icon
              type={TypesIcon.ROUNDEDRETURN}
              viewBox="0 0 28.451 26.164"
              width={px(28.451)}
              height={px(26.164)}
            />
          </RoundedButton>
        </div> */}
      </main>
    </div>
  );
};
