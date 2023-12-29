// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useParams } from 'react-router';

import { addNews } from '../../actions/news';
import {
  Button,
  HeaderColorBack,
  ObjectNameObjectDescriptionPage,
  RoundedButton,
  StyledAttachment,
} from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { objectShemaPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { eventObjectSelector } from '../../selectors/get-event';
import { TypesIcon } from '../../types/TypesIcon';
import StyledShema from '../../components/styled-shema';

export const SchemePage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { id, index } = useParams();

  const { show, handleClose } = useContext(StateContext);
  const data = useSelector(eventObjectSelector);

  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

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

  const updatedNameAndDescription = () => {
    setInputsData(inputData => {
      dispatch(
        addNews({
          eventId: id,
          title: inputData?.title,
          files: data?.ball,
        }),
      );
      return inputData;
    });
  };

  const handleClear = () => {
    setInputsData({
      title: '',
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  window?.addEventListener('scroll', scrollHandler);

  const hadleSave = async (imageId, croppedImg, type) => {
    if (imageId) {
      const formDateFile = new FormData();
      formDateFile.append('file', croppedImg);
      // dispatch(updateAttachment({ data: formDateFile, id: imageId }));
      handleClose();
    } else {
      const formDateFile = new FormData();
      formDateFile.append('files', croppedImg);
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('type', type);
      await dispatch(addNews(formDateFile));
      handleClose();
    }
  };

  return (
    <div className="global-container ">
      <main>
        <div>
          <DraggableModal show={true} onClose={handleClose}>
            <StyledShema index={6} />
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

          {/* {data && (
            <GalleryObjectDescription data={objectNewsGallery} index={index} setIndex={setIndex} />
          )} */}
          <ObjectNameObjectDescriptionPage
            setInputsData={setInputsData}
            inputsData={inputsData}
            data={objectShemaPage}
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
            onClick={() => {}}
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
              onClick={() => {}}
              onKeyDown={() => {}}
            >
              Удалить новость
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
