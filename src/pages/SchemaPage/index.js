// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../../actions/attachment';
import { getEvent } from '../../actions/event';
import { Button, ObjectNameObjectDescriptionPage } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { SingleSlider } from '../../components/single-slider';
import { StateContext } from '../../components/state-provider';
import { StyledShema } from '../../components/styled-shema';
import { objectShemaPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { BackButton } from '../../new-architecture/shared';
import { authActiveIdSelector } from '../../selectors/auth';
import { eventObjectSelector, schemaObjectSelector } from '../../selectors/get-event';

export const SchemaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const id = useSelector(authActiveIdSelector);

  const schema = useSelector(schemaObjectSelector); //  данные с сервера - массив схем
  console.log('schema', schema);
  const [imgArray, setImgArray] = useState(schema); // массив данных - изначально то, что получено с сервера
  const [index, setIndex] = useState(0); // индекс (для данных)

  const { show, handleShow, handleClose } = useContext(StateContext);
  const data = useSelector(eventObjectSelector); // данные об объекте

  const [tempImg, setTempImg] = useState(); // загруженное(добавленное) изображение - для отображенія на страніце

  const [croppedImage, setCroppedImage] = useState(); // загруженное(добавленное) изображение - для отправки с запросом
  const [filesSrc, setFilesSrc] = useState();
  const [inputsData, setInputsData] = useState({
    title: imgArray?.[index]?.title,
  });

  const handleNavigateObject = () => {
    navigate(`/profile/edit`);
  };

  const del = async () => {
    await dispatch(deleteAttachment({ id: schema[index]?.id }));
    await dispatch(getEvent({ id: data?.id }));
    handleNavigateObject();
  };

  const handleClear = () => {
    del();
  };

  const hadleSave = async croppedImg => {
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
      dispatch(updateAttachment({ data: formDateFile, id: schema[index]?.id }));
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
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setInputsData({
      title: imgArray?.[index]?.title,
    });
  }, [index]);

  useEffect(() => {
    if (tempImg) {
      setImgArray(
        [...schema, { id: schema.length, src: tempImg, type: 'SCHEMA', title: '' }].filter(
          item => item.type !== 'blueBg',
        ),
      );
    }
  }, [tempImg]);

  const checkDisabled = () => {
    if (index === schema?.length) {
      return !croppedImage || !inputsData?.title;
    }
    return inputsData?.title === imgArray?.[index]?.title || !inputsData?.title;
  };

  return (
    <div className="global-container ">
      <main>
        <div>
          <DraggableModal show={show} onClose={handleClose}>
            <StyledShema
              setTempImg={setTempImg}
              setIndex={setIndex}
              setCroppedImage={setCroppedImage}
              setFilesSrc={setFilesSrc}
              filesSrc={filesSrc}
              images={schema}
              setInputsData={setInputsData}
            />
          </DraggableModal>
        </div>
        <BackButton
          onClick={() => {
            navigate(`/profile/edit`);
          }}
        />
        <div
          style={{
            marginTop: px(29),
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
            tempImg={tempImg}
            images={imgArray}
            handleShow={handleShow}
            index={index}
            setIndex={setIndex}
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
            /* disabled={!croppedImage || !inputsData?.title} */
            disabled={checkDisabled()}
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
              Удалить карту
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
