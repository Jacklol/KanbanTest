/* eslint-disable no-await-in-loop */
// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../../actions/attachment';
import { getEvent } from '../../actions/event';
import { Button, HeaderColorBack } from '../../components';
import { px } from '../../constants/Px';
import { DynamicImageSlider, Textarea } from '../../new-architecture/shared';
import { capitalizeFirstLetter } from '../../new-architecture/utils';
import { urlToBlob } from '../../new-architecture/utils/blob';
import { authActiveIdSelector } from '../../selectors/auth';
import { schemaObjectSelector } from '../../selectors/get-event';

export const SchemaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const id = useSelector(authActiveIdSelector);

  const schema = useSelector(schemaObjectSelector);

  const [images, setImages] = useState(
    schema
      /* ?.slice()
      .sort((a, b) => a.id - b.id) */
      ?.map((item, key) => ({
        src: item?.src,
        key,
      })),
  );

  useEffect(() => {
    setImages(
      schema
        /* ?.slice()
        .sort((a, b) => a.id - b.id) */
        ?.map((item, key) => ({
          src: item?.src,
          key,
        })),
    );
  }, [schema]);

  const [inputsData, setInputsData] = useState({
    title: schema && (schema[index]?.title || ''),
  });

  useEffect(
    () =>
      setInputsData({
        title: schema && (schema[index]?.title || ''),
      }),
    [index, schema],
  );

  useEffect(() => {
    setInputsData({
      title: schema?.find(item => item?.src === images[index]?.src)?.title || '',
    });
  }, [JSON.stringify(images), index]);

  const handleNavigateObject = () => {
    navigate(`/profile/edit`);
  };

  const del = async () => {
    await dispatch(
      deleteAttachment({ id: schema?.find(item => item?.src === images[index]?.src)?.id })
    );
    await dispatch(getEvent({ id }));
    handleNavigateObject();
  };

  const handleClear = () => {
    del();
  };

  const handleSave = async () => {
    if (schema && schema[index]?.id && images[index].src) {
      for (let i = 0; i < images.length; i++) {
        const formDateFile = new FormData();
        formDateFile.append('file', await urlToBlob(images[i].src));
        formDateFile.append(
          'title',
          i === index
            ? inputsData?.title
            : schema?.find(item => item?.src === images[i]?.src)?.title || inputsData?.title,
        );
        formDateFile.append('priority', i);
        formDateFile.append('eventId', id);
        formDateFile.append('type', 'SCHEMA');
        if (schema?.find(item => item?.src === images[i]?.src)?.id)
          await dispatch(
            updateAttachment({
              data: formDateFile,
              id: schema?.find(item => item?.src === images[i]?.src)?.id,
            }),
          );
        else {
          const { payload } = await dispatch(addAttachment(formDateFile));
          /* if (payload?.status === 201) {
            handleNavigateObject();
          } */
        }
      }
      dispatch(getEvent({ id }));
      handleNavigateObject();
      /* const formDateFile = new FormData();
      formDateFile.append('file', await urlToBlob(images[index].src));
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('priority', index);
      dispatch(updateAttachment({ data: formDateFile, id: schema?.find(item => item?.src === images[index]?.src)?.id })); */
    } else {
      const formDateFile = new FormData();
      formDateFile.append('file', await urlToBlob(images[index].src, index));
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('eventId', id);
      formDateFile.append('type', 'SCHEMA');
      formDateFile.append('priority', index);
      const { payload } = await dispatch(addAttachment(formDateFile));
      dispatch(getEvent({ id }));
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

          <DynamicImageSlider
            schemas
            withText
            clearText={() => setInputsData({ title: '' })}
            items={schema
              /* ?.slice()
              .sort((a, b) => a.id - b.id) */
              ?.map(item => ({
                src: `${item.src}`,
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
              maxLength={36}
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
              onChange={title =>
                setInputsData({ ...inputsData, title: capitalizeFirstLetter(title) })
              }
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
            disabled={images && (!images[index]?.src || !inputsData?.title)}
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
      </main>
    </div>
  );
};
