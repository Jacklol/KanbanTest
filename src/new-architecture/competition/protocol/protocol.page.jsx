/* eslint-disable no-await-in-loop */
// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../../../actions/attachment';
import {
  addCompetitionAttachment,
  deleteCompetitionAttachment,
  getCompetitionCabinet,
  updateCompetitionAttachment,
} from '../../../actions/competition';
import { getEvent } from '../../../actions/event';
import { Button } from '../../../components';
import { authActiveIdSelector } from '../../../selectors/auth';
import { competitionProtocolsSelector } from '../../../selectors/competition';
import { updateCompetition } from '../../profile/edit/components/competition-form/services/competition.service';
import { BackButton, DynamicImageSlider, Textarea } from '../../shared';
import { capitalizeFirstLetter, px } from '../../utils';
import { urlToBlob } from '../../utils/blob';

export const ProtocolPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const [index, setIndex] = useState(0);
  const id = useSelector(authActiveIdSelector);

  const protocol = useSelector(competitionProtocolsSelector);

  const [images, setImages] = useState(
    protocol
      /* ?.slice()
      .sort((a, b) => a.id - b.id) */
      ?.map((item, key) => ({
        src: item?.src,
        key,
      })),
  );

  useEffect(() => {
    setImages(
      protocol
        /* ?.slice()
        .sort((a, b) => a.id - b.id) */
        ?.map((item, key) => ({
          src: item?.src,
          key,
        })),
    );
  }, [protocol]);

  const [inputsData, setInputsData] = useState({
    title: protocol && (protocol[index]?.title || ''),
  });

  useEffect(
    () =>
      setInputsData({
        title: protocol && (protocol[index]?.title || ''),
      }),
    [index, protocol],
  );

  useEffect(() => {
    setInputsData({
      title: protocol?.find(item => item?.src === images[index]?.src)?.title || '',
    });
  }, [JSON.stringify(images), index]);

  const handleNavigateObject = async () => {
    if (state.prevPath) {
      navigate('/user-object');
    } else {
      await updateCompetition(dispatch, state?.competition, state?.fields);
      navigate(`/profile/edit`);
    }
  };

  const del = async () => {
    await dispatch(
      deleteCompetitionAttachment({
        id: protocol?.find(item => item?.src === images[index]?.src)?.id,
      }),
    );
    await dispatch(getCompetitionCabinet({ id }));
    handleNavigateObject();
  };

  const handleClear = () => {
    del();
  };

  const handleSave = async () => {
    if (protocol && protocol[index]?.id && images[index].src) {
      for (const [i, image] of images.entries()) {
        const formDateFile = new FormData();
        formDateFile.append('file', await urlToBlob(image.src));
        formDateFile.append(
          'title',
          i === index
            ? inputsData?.title
            : protocol?.find(item => item?.src === image?.src)?.title || inputsData?.title,
        );
        formDateFile.append('priority', i);
        formDateFile.append('cabinetId', id);
        formDateFile.append('type', 'PROTOCOL');
        if (protocol?.find(item => item?.src === image?.src)?.id)
          await dispatch(updateCompetitionAttachment({
                data: formDateFile,
                id: protocol?.find(item => item?.src === image?.src)?.id,
              }));
        else {
          const { payload } = await dispatch(addCompetitionAttachment(formDateFile));
        }
      }
      dispatch(getCompetitionCabinet({ id }));
      handleNavigateObject();
    } else {
      const formDateFile = new FormData();
      formDateFile.append('file', await urlToBlob(images[index].src, index));
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('cabinetId', id);
      formDateFile.append('type', 'PROTOCOL');
      formDateFile.append('priority', index);

      const { payload } = await dispatch(addCompetitionAttachment(formDateFile));
      dispatch(getCompetitionCabinet({ id }));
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
        <BackButton
          onClick={async () => {
            if (state.prevPath) {
              navigate('/user-competition');
            } else {
              await updateCompetition(dispatch, state?.competition, state?.fields);
              navigate(`/profile/edit`);
            }
          }}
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
              {`Протоколы\n`}
            </p>

            <p
              className="whitespace-pre-wrap  font-normal"
              style={{ fontSize: px(15), lineHeight: px(20), paddingTop: px(5) }}
            >
              {`Работа с сервисом будет возможна,\nесли Вы заполните все формы`}
            </p>
          </div>

          <DynamicImageSlider
            schemas
            withText
            crop={{ width: 141, height: 215 }}
            clearText={() => setInputsData({ title: '' })}
            items={protocol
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
              paddingTop: px(30),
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
                Название файла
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
            marginTop={30}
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
              marginTop: px(18),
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
