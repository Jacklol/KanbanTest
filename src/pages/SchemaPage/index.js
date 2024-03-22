/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../../actions/attachment';
import {
  addCompetitionAttachment,
  deleteCompetitionAttachment,
  getCompetitionCabinet,
  updateCompetitionAttachment,
} from '../../actions/competition';
import { getEvent } from '../../actions/event';
import {
  addGuideAttachment,
  deleteGuideAttachment,
  getGuideCabinet,
  updateGuideAttachment,
} from '../../actions/guide';
import { Button } from '../../components';
import { px } from '../../constants/Px';
import { updateCompetition } from '../../new-architecture/profile/edit/components/competition-form/services/competition.service';
import { updateGuide } from '../../new-architecture/profile/edit/components/guide-form/services/guide.service';
import { updateProfile } from '../../new-architecture/profile/edit/components/object-form/services/object.service';
import { BackButton, DynamicImageSlider, Textarea } from '../../new-architecture/shared';
import { capitalizeFirstLetter } from '../../new-architecture/utils';
import { urlToBlob } from '../../new-architecture/utils/blob';
import { authActiveIdSelector, authActiveType } from '../../selectors/auth';
import { competitionSchemasSelector } from '../../selectors/competition';
import { schemaObjectSelector } from '../../selectors/get-event';
import { guideSchemasSelector } from '../../selectors/guide';

export const SchemaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const [index, setIndex] = useState(0);
  const id = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);

  const schema = useSelector(
    activeType === 'competition' || activeType === 'administeredCompetition'
      ? competitionSchemasSelector
      : activeType === 'object' || activeType === 'administeredObject'
        ? schemaObjectSelector
        : guideSchemasSelector,
  );

  console.log(schema);

  const [images, setImages] = useState(
    schema?.map((item, key) => ({
      src: item?.src,
      key,
    })),
  );

  useEffect(() => {
    setImages(
      schema?.map((item, key) => ({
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

  const handleNavigateObject = async () => {
    if (state.prevPath) {
      navigate(
        activeType === 'competition' || activeType === 'administeredCompetition'
          ? '/user-competition'
          : activeType === 'object' || activeType === 'administeredObject'
            ? '/user-object'
            : '/user-guide',
      );
    } else {
      if (activeType === 'object' || activeType === 'administeredObject')
        await updateProfile(dispatch, state?.object, state?.fields);
      if (activeType === 'competition' || activeType === 'administeredCompetition')
        await updateCompetition(dispatch, state?.competition, state?.fields);
      if (activeType === 'guide' || activeType === 'administeredGuide')
        await updateGuide(dispatch, state?.competition, state?.fields);
      navigate(`/profile/edit`);
    }
  };

  const del = async () => {
    await dispatch(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? deleteCompetitionAttachment({
            id: schema?.find(item => item?.src === images[index]?.src)?.id,
          })
        : activeType === 'object' || activeType === 'administeredObject'
          ? deleteAttachment({ id: schema?.find(item => item?.src === images[index]?.src)?.id })
          : deleteGuideAttachment({
              id: schema?.find(item => item?.src === images[index]?.src)?.id,
            }),
    );
    await dispatch(
      activeType === 'competition' || activeType === 'administeredCompetition'
        ? getCompetitionCabinet({ id })
        : activeType === 'object' || activeType === 'administeredObject'
          ? getEvent({ id })
          : getGuideCabinet({ id }),
    );
    handleNavigateObject();
  };

  const handleClear = () => {
    del();
  };

  const handleSave = async () => {
    if (schema && schema[index]?.id && images[index].src) {
      for (const [i, image] of images.entries()) {
        const formDateFile = new FormData();
        formDateFile.append('file', await urlToBlob(image.src));
        formDateFile.append(
          'title',
          i === index
            ? inputsData?.title
            : schema?.find(item => item?.src === image?.src)?.title || inputsData?.title,
        );
        formDateFile.append('priority', i);
        formDateFile.append('eventId', id);
        formDateFile.append('cabinetId', id);
        formDateFile.append('type', 'SCHEMA');
        if (schema?.find(item => item?.src === image?.src)?.id)
          await dispatch(
            activeType === 'competition' || activeType === 'administeredCompetition'
              ? updateCompetitionAttachment({
                  data: formDateFile,
                  id: schema?.find(item => item?.src === image?.src)?.id,
                })
              : activeType === 'object' || activeType === 'administeredObject'
                ? updateAttachment({
                    data: formDateFile,
                    id: schema?.find(item => item?.src === image?.src)?.id,
                  })
                : updateGuideAttachment({
                    data: formDateFile,
                    id: schema?.find(item => item?.src === image?.src)?.id,
                  }),
          );
        else {
          const { payload } = await dispatch(
            activeType === 'competition' || activeType === 'administeredCompetition'
              ? addCompetitionAttachment(formDateFile)
              : activeType === 'object' || activeType === 'administeredObject'
                ? addAttachment(formDateFile)
                : addGuideAttachment(formDateFile),
          );
        }
      }
      dispatch(
        activeType === 'competition' || activeType === 'administeredCompetition'
          ? getCompetitionCabinet({ id })
          : activeType === 'object' || activeType === 'administeredObject'
            ? getEvent({ id })
            : getGuideCabinet({ id }),
      );
      handleNavigateObject();
    } else {
      const formDateFile = new FormData();
      formDateFile.append('file', await urlToBlob(images[index].src, index));
      formDateFile.append('title', inputsData?.title);
      formDateFile.append('eventId', id);
      formDateFile.append('cabinetId', id);
      formDateFile.append('type', 'SCHEMA');
      formDateFile.append('priority', index);
      if (activeType === 'competition' || activeType === 'administeredCompetition') {
        const { payload } = await dispatch(addCompetitionAttachment(formDateFile));
        dispatch(getCompetitionCabinet({ id }));
        if (payload?.status === 201) {
          handleNavigateObject();
        }
      } else if (activeType === 'guide' || activeType === 'administeredGuide') {
        const { payload } = await dispatch(addGuideAttachment(formDateFile));
        dispatch(getGuideCabinet({ id }));
        if (payload?.status === 201) {
          handleNavigateObject();
        }
      } else {
        const { payload } = await dispatch(addAttachment(formDateFile));
        dispatch(getEvent({ id }));
        if (payload?.status === 201) {
          handleNavigateObject();
        }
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
            if (state?.prevPath) {
              navigate(
                activeType === 'competition' || activeType === 'administeredCompetition'
                  ? '/user-competition'
                  : activeType === 'object' || activeType === 'administeredObject'
                    ? '/user-object'
                    : '/user-guide',
              );
            } else {
              if (activeType === 'object' || activeType === 'administeredObject')
                await updateProfile(dispatch, state?.object, state?.fields);
              if (activeType === 'competition' || activeType === 'administeredCompetition')
                await updateCompetition(dispatch, state?.competition, state?.fields);
              if (activeType === 'guide' || activeType === 'administeredGuide')
                await updateGuide(dispatch, state?.competition, state?.fields);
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
              paddingBottom: px(22),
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
              paddingTop: px(25),
            }}
          >
            <div
              style={{
                paddingBottom: px(22),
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
              placeholder={`Введите текст не более\n34 знаков`}
              title="1. Заголовок на обложке"
              textareaHight={px(90)}
              style={{
                height: px(130),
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
