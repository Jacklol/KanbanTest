// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { addAttachment, updateAttachment } from '../../actions/attachment';
import {
  Button,
  HeaderColorBack,
  ObjectNameObjectDescriptionPage,
  RoundedButton,
} from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { StyledShema } from '../../components/styled-shema';
import { objectShemaPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { eventObjectSelector } from '../../selectors/get-event';
import { TypesIcon } from '../../types/TypesIcon';

export const SchemaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { id, index } = useParams();

  const { show, handleShow, handleClose } = useContext(StateContext);
  const data = useSelector(eventObjectSelector);

  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [croppedImage, setCroppedImage] = useState();
  const [filesSrc, setFilesSrc] = useState();
  const [inputsData, setInputsData] = useState({
    title: data?.title,
  });

  function scrollHandler() {
    if (window.scrollY > scrollValue && scrollValue > 500) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setScrollValue(window.scrollY);
  }
  const croppedImageUrl = croppedImage ? URL.createObjectURL(croppedImage) : '';

  const handleClear = () => {
    setInputsData({
      title: '',
    });
    setFilesSrc();
    setCroppedImage();
  };

  window?.addEventListener('scroll', scrollHandler);

  const handleNavigateObject = () => {
    navigate(`/object-description/${id}`);
  };

  const hadleSave = async (imageId, croppedImg) => {
    if (imageId === 'new') {
      const formDateFile = new FormData();
      formDateFile.append('file', croppedImg);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('eventId', id);
      formDateFile.append('type', 'SCHEMA');
      const { payload } = await dispatch(addAttachment(formDateFile));
      if (payload?.status === 201) {
        handleNavigateObject();
      }
    } else {
      const formDateFile = new FormData();
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('file', croppedImg);
      dispatch(updateAttachment({ data: formDateFile, id: imageId }));
    }
  };


  const hadleDelete = async (imageId, croppedImg) => {
    if (imageId === 'new') {
      const formDateFile = new FormData();
      formDateFile.append('file', croppedImg);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('eventId', id);
      formDateFile.append('type', 'SCHEMA');
      const { payload } = await dispatch(addAttachment(formDateFile));
      if (payload?.status === 201) {
        handleNavigateObject();
      }
    } else {
      const formDateFile = new FormData();
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('file', croppedImg);
      dispatch(updateAttachment({ data: formDateFile, id: imageId }));
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="global-container ">
      <main>
        <div>
          <DraggableModal show={show} onClose={handleClose}>
            <StyledShema
              index={6}
              setCroppedImage={setCroppedImage}
              setFilesSrc={setFilesSrc}
              filesSrc={filesSrc}
            />
          </DraggableModal>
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
              {`Карты. Схемы\n`}
            </p>

            <p
              className="whitespace-pre-wrap  font-normal"
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {`Работа с сервисом будет возможна,\nесли Вы заполните все формы`}
            </p>
          </div>
          <div
            style={{
              height: px(290),
            }}
            className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
          >
            {filesSrc?.url ? (
              <>
                <RoundedButton
                  bgShadow
                  className="absolute"
                  style={{ top: px(120), left: px(105), zIndex: 5 }}
                >
                  <Icon
                    onClick={handleShow}
                    type={TypesIcon.PENSIL}
                    viewBox="0 0 18.51 23.873"
                    width={px(18.51)}
                    height={px(23.873)}
                    fill="#0A84FE"
                  />
                </RoundedButton>
                <RoundedButton
                  bgShadow
                  className="absolute"
                  style={{ top: px(120), left: px(165), zIndex: 5 }}
                >
                  <Icon
                    onClick={handleClear}
                    type={TypesIcon.SMALLBASKET}
                    viewBox="0 0 20.5 25.231"
                    width={px(20.5)}
                    height={px(25.231)}
                  />
                </RoundedButton>
              </>
            ) : (
              <RoundedButton
                bgShadow
                className="absolute"
                style={{ top: px(120), left: px(135), zIndex: 5 }}
              >
                <Icon
                  onClick={() => {
                    handleShow();
                  }}
                  type={TypesIcon.ADDPLUS}
                  viewBox="0 0 26.95 26.95"
                  width={px(26.95)}
                  height={px(26.95)}
                  fill="#0A84FE"
                />
              </RoundedButton>
            )}

            {croppedImageUrl && (
              <img
                src={croppedImageUrl}
                className="slider__image"
                style={{
                  width: px(141),
                  height: px(216),
                }}
                alt={`shema-${id}`}
              />
            )}
          </div>

          <ObjectNameObjectDescriptionPage
            setInputsData={setInputsData}
            inputsData={inputsData}
            data={objectShemaPage}
            isUpdate
          />
        </div>
        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <Button
            className="w-full border-[1px] border-solid border-[#dddddd]"
            marginTop={40}
            height={60}
            borderRadius={0}
            disabled={!croppedImage || !inputsData?.title}
            onClick={() => {
              hadleSave(index, croppedImage);
            }}
          >
            Применить
          </Button>
          <div
            style={{
              marginTop: px(20),
              paddingBottom: px(80),
            }}
            className="flex justify-center"
          >
            <div
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal text-[#FA0303]"
              onClick={handleClear}
              onKeyDown={handleClear}
            >
              Удалить карту, …
            </div>
          </div>
        </div>
        <div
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
        </div>
      </main>
    </div>
  );
};
