// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../../actions/attachment';
import { getEvent } from '../../actions/event';
import { Button, HeaderColorBack, ObjectNameObjectDescriptionPage } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { SingleSlider } from '../../components/single-slider';
import { StateContext } from '../../components/state-provider';
import { StyledShema } from '../../components/styled-shema';
import { objectShemaPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { eventObjectSelector, schemaObjectSelector } from '../../selectors/get-event';
import { set } from 'lodash';

export const SchemaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { id, index } = useParams();

  const schema = useSelector(schemaObjectSelector);
  const [imgArray, setImgArray] = useState(schema);
  const [ind, setInd] = useState(0);

  const { show, handleShow, handleClose } = useContext(StateContext);
  const data = useSelector(eventObjectSelector); // данные об объекте

  const [tempImg, setTempImg] = useState();

  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [croppedImage, setCroppedImage] = useState();
  const [filesSrc, setFilesSrc] = useState();
  const [inputsData, setInputsData] = useState({
    title: imgArray[ind]?.title,
  });

  /* function scrollHandler() {
    if (window.scrollY > scrollValue && scrollValue > 500) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setScrollValue(window.scrollY);
  } */
  const croppedImageUrl = croppedImage ? URL.createObjectURL(croppedImage) : '';

  const handleClear = () => {
    const del = async () => {
      await dispatch(deleteAttachment({ id: schema[ind]?.id }));
      await dispatch(getEvent({ id: data?.id }));
    };
    del();
  };

  /* window?.addEventListener('scroll', scrollHandler); */

  const handleNavigateObject = () => {
    navigate(`/object-description/${id}`);
  };

  const hadleSave = async (imageId, croppedImg) => {
    if (croppedImg) {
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
      dispatch(updateAttachment({ data: formDateFile, id: schema[ind]?.id }));
    }
  };

  /* const hadleDelete = async (imageId, croppedImg) => {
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
  }; */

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
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setInputsData({
      title: imgArray[ind]?.title,
    });
  }, [ind]);

  useEffect(() => {
    if (tempImg)
      setImgArray(
        [...schema, { id: schema.length, src: tempImg, type: 'SCHEMA', title: '' }].filter(
          item => item.type !== 'blueBg',
        ),
      );
  }, [tempImg]);

  return (
    <div className="global-container ">
      <main>
        <div>
          <DraggableModal show={show} onClose={handleClose}>
            <StyledShema
              setIndex={setInd}
              setCroppedImage={setCroppedImage}
              setFilesSrc={setFilesSrc}
              filesSrc={filesSrc}
              images={schema}
              setInputsData={setInputsData}
            />
          </DraggableModal>
        </div>
        <div className="fixed top-0 z-10 w-full bg-[white]">
          <HeaderColorBack
            onClick={() => {
              navigate(`/object-description`);
            }}
          />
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

          <SingleSlider
            /* images={
              tempImg
                ? [...schema, { id: schema.length, src: tempImg, type: 'SCHEMA', title: '' }]
                : schema
            } */
            images={imgArray}
            handleShow={handleShow}
            index={ind}
            setIndex={setInd}
            setInputsData={setInputsData}
          />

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
            disabled={(!croppedImage || !inputsData?.title) && ind === schema.length}
            onClick={() => {
              hadleSave(croppedImage);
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
