// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../../actions/attachment';
import { getEvent } from '../../actions/event';
import { Button, HeaderColorBack } from '../../components';
import { px } from '../../constants/Px';
import { DynamicImageSlider, Textarea } from '../../new-architecture/shared';
import { authActiveIdSelector } from '../../selectors/auth';
import { schemaObjectSelector } from '../../selectors/get-event';
import { urlToBlob } from '../../new-architecture/utils/blob';

export const SchemaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const id = useSelector(authActiveIdSelector);

  const schema = useSelector(schemaObjectSelector); //  данные с сервера - массив схем
  console.log('schema', schema);
  // const [imgArray, setImgArray] = useState(schema); // массив данных - изначально то, что получено с сервера

  const [images, setImages] = useState(
    schema
      ?.slice()
      .sort((a, b) => a.id - b.id)
      .map((item, key) => ({
        src: item?.src,
        key,
      })),
  );

  useEffect(() => {
    // setImgArray(schema);
    setImages(
      schema
        ?.slice()
        .sort((a, b) => a.id - b.id)
        .map((item, key) => ({
          src: item?.src,
          key,
        })),
    );
  }, [schema]);

  console.log('images', images);

  const [inputsData, setInputsData] = useState({
    title: schema[index]?.title || '',
  });

  useEffect(
    () =>
      setInputsData({
        title: schema[index]?.title || '',
      }),
    [index, schema],
  );

  const handleNavigateObject = () => {
    navigate(`/profile/edit`);
  };

  const del = async () => {
    await dispatch(deleteAttachment({ id: schema[index]?.id }));
    await dispatch(getEvent({ id }));
    handleNavigateObject();
  };

  const handleClear = () => {
    del();
  };

  const handleSave = async () => {
    if (schema && schema[index]?.id && images[index].src) {
      const formDateFile = new FormData();
      formDateFile.append('file', await urlToBlob(images[index].src));
      formDateFile.append('title', inputsData?.title);
      dispatch(updateAttachment({ data: formDateFile, id: schema[index]?.id }));
    } else {
      const formDateFile = new FormData();
      formDateFile.append('file', await urlToBlob(images[index].src));
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('eventId', id);
      formDateFile.append('type', 'SCHEMA');
      const { payload } = await dispatch(addAttachment(formDateFile));
      if (payload?.status === 201) {
        handleNavigateObject();
      }
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getEvent({ id }));
  }, []);

  return (
    <div className="global-container ">
      <main>
        <div className="fixed top-0 z-10 w-full bg-[white]">
          <HeaderColorBack
            onClick={() => {
              navigate(`/profile/edit`);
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

          {/* <SingleSlider
            tempImg={tempImg}
            images={imgArray}
            handleShow={handleShow}
            index={index}
            setIndex={setIndex}
            setInputsData={setInputsData}
          /> */}

          <DynamicImageSlider
            schemas
            withText
            clearText={() => setInputsData({ title: '' })}
            items={schema
              ?.slice()
              .sort((a, b) => a.id - b.id)
              ?.map(item => ({
                /* label: 'Карты. Схемы',
                key: 'schema', */
                src: `${item.src}`,
                /* crop: {
                  width: 141,
                  height: 215,
                }, */
              }))}
            onSwipe={setIndex}
            onChange={setImages}
          />

          <div
            style={{
              paddingLeft: px(15),
              paddingRight: px(15),
              paddingBottom: px(10),
              paddingTop: px(20),
            }}
          >
            <Textarea
              placeholder="Введите текст не более 36 знаков"
              title="1. Заголовок на обложке"
              textareaHight={px(90)}
              style={{
                height: px(130),
                marginBottom: px(20),
                paddingTop: px(4),
                paddingLeft: px(18),
                paddingRight: px(18),
              }}
              value={inputsData.title}
              onChange={title => setInputsData({ ...inputsData, title })}
            />
          </div>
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
            disabled={!images[index]?.src || !inputsData?.title}
            onClick={() => {
              handleSave();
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
