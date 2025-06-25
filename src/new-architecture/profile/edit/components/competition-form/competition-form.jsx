/* eslint-disable no-shadow */
import { throttle } from 'lodash';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { DatePicker, LoaderComponent } from '../../../../../components';
import { StyledInput } from '../../../../../components/styled-input';
import { AreaAndDistrictOptions, timeDateProfile } from '../../../../../constants/Component';
import { authActiveType } from '../../../../../selectors/auth';
import { TypesIcon } from '../../../../../types/TypesIcon';
import {
  BackButton,
  CircleButton,
  DynamicImageSlider,
  Icon,
  ScrollButtonsContainer,
  Textarea,
} from '../../../../shared';
import { px } from '../../../../utils';
import { useProfile } from '../../../hooks';
import { getInitialFields, mapCompetitionToFields } from './helpers/competition.helpers';
import { updateCompetition } from './services/competition.service';
import { handleAttachments } from './services/handleAttachments';
import { handleGallery } from './services/handleGallery';

const getAttachment = (fields, key) => fields?.attachments?.find?.(att => att?.key === key);

export const CompetitionForm = ({ competition }) => {
  const [fields, setFields] = useState();
  const [id, setId] = useState();
  const [isPeriod, setIsPeriod] = useState('');
  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [protocolsIndex, setProtocolsIndex] = useState(0);
  const [schemasIndex, setSchemasIndex] = useState(0);
  const activeType = useSelector(authActiveType);
  const [coordinatesValid, setCoordinatesValid] = useState(true);
  const [linksValid, setLinksValid] = useState({
    viber: true,
    telegram: true,
    whatsapp: true,
  });

  const [showClearButton, setShowClearButton] = useState(false);
  const scrollValue = useRef(0);

  useLayoutEffect(() => {
    setFields(mapCompetitionToFields(competition));
  }, [JSON.stringify(competition)]);

  useEffect(() => {
    const scrollHandler = throttle(() => {
      setShowClearButton(
        JSON.stringify(getInitialFields(competition)) !== JSON.stringify(fields) &&
          !(window.scrollY > scrollValue.current && scrollValue.current > 500),
      );
      scrollValue.current = window.scrollY;
    }, 200);

    scrollHandler();

    window.addEventListener('scroll', scrollHandler);
    return () => window.removeEventListener('scroll', scrollHandler);
  }, [fields, competition]);

  const { updateFunction: updateProfileFunction } = useProfile();

  const navigate = useNavigate();

  const optionAreaDistrictFilter = (id, country) => {
    if (country === '') {
      return [];
    }
    return id === 2 && country === 'Россия'
      ? AreaAndDistrictOptions.russiaDistricts
      : id === 3 && country === 'Россия'
        ? AreaAndDistrictOptions.regionsAndAreas[fields?.contacts?.region] || []
        : id === 3 && country === 'Беларусь'
          ? AreaAndDistrictOptions.belarusAreas
          : AreaAndDistrictOptions.kazachstanAreas;
  };

  const openPicker = (id_, label) => {
    setId(id_);
    setIsPeriod(label);
    setShow(true);
  };

  const setMainPhoneStartTime = value =>
    setFields({ ...fields, contacts: { ...fields.contacts, mainPhoneStartTime: value?.hour } });

  const setMainPhoneEndTime = value =>
    setFields({ ...fields, contacts: { ...fields.contacts, mainPhoneEndTime: value?.hour } });

  const setSecondaryPhoneStartTime = value =>
    setFields({
      ...fields,
      contacts: { ...fields.contacts, secondaryPhoneStartTime: value?.hour },
    });

  const setSecondaryPhoneEndTime = value =>
    setFields({ ...fields, contacts: { ...fields.contacts, secondaryPhoneEndTime: value?.hour } });

  const updateAttachments = async (data, isGallery) => {
    await (isGallery
      ? handleGallery(fields, data, setFields, competition?.id)
      : handleAttachments(fields, data, setFields, competition?.id));
  };

  return (
    <>
      {isLoading && <LoaderComponent />}
      <DatePicker
        period
        singleItem
        title="Время. Период"
        setShow={setShow}
        show={show}
        data={timeDateProfile}
        setPickerValue={
          id === 6 && isPeriod === 'start'
            ? setMainPhoneStartTime
            : id === 6 && isPeriod === 'end'
              ? setMainPhoneEndTime
              : id === 7 && isPeriod === 'start'
                ? setSecondaryPhoneStartTime
                : id === 7 && isPeriod === 'end'
                  ? setSecondaryPhoneEndTime
                  : () => {}
        }
        pickerValue={{
          hour:
            id === 6 && isPeriod === 'start'
              ? fields?.contacts?.mainPhoneStartTime
              : id === 6 && isPeriod === 'end'
                ? fields?.contacts?.mainPhoneEndTime
                : id === 7 && isPeriod === 'start'
                  ? fields?.contacts?.secondaryPhoneStartTime
                  : id === 7 && isPeriod === 'end'
                    ? fields?.contacts?.secondaryPhoneEndTime
                    : '',
        }}
        buttonTitle="Применить"
        isLine
      />
      <div className="fixed top-0 z-10 w-full bg-[white]">
        <BackButton
          onClick={async () => {
            if (!isLoading) {
              setIsLoading(true);
              await updateCompetition(competition, {
                ...fields,
                contacts: {
                  ...fields.contacts,
                  coordinates: coordinatesValid ? fields.contacts.coordinates : '',
                  viberLink: linksValid.viber ? fields.contacts.viberLink : '',
                  whatsAppLink: linksValid.whatsapp ? fields.contacts.whatsAppLink : '',
                  telegramLink: linksValid.telegram ? fields.contacts.telegramLink : '',
                },
              });
              await updateProfileFunction();
              setIsLoading(false);
              navigate(`/user-competition`);
            }
          }}
        />
      </div>
      <div
        style={{
          paddingBottom: px(80),
          paddingTop: px(80),
        }}
      >
        <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
          <p
            style={{
              fontSize: px(32),
              lineHeight: px(32),
            }}
            className="whitespace-pre-wrap  font-light"
          >
            Название. Фото. Описание объекта
          </p>
          <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
            Работа с сервисом будет возможна, если Вы заполните все формы
          </p>
          <Textarea
            placeholder="Введите текст"
            title="Название"
            noEnter
            style={{
              height: px(114),
              marginTop: px(20),
              marginBottom: px(10),
              paddingTop: px(11),
              paddingLeft: px(18),
              paddingRight: px(18),
            }}
            value={fields?.name}
            onChange={value => setFields({ ...fields, name: value })}
          />
          <Textarea
            placeholder="Введите текст"
            title="Описание"
            textareaHight={px(280)}
            style={{
              height: px(330),
              paddingTop: px(4),
              paddingLeft: px(18),
              paddingRight: px(14),
              paddingBottom: px(14),
            }}
            value={fields?.description}
            onChange={value => setFields({ ...fields, description: value })}
          />

          <div className="flex flex-col" style={{ marginTop: px(25), marginBottom: px(26.26) }}>
            <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Логотип. Открытка, …
            </p>
            <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
              Редактируйте по своему усмотрению
            </p>
          </div>

          <div
            className="flex flex-row items-center"
            style={{ gap: px(16.86), marginTop: px(33), marginBottom: px(26.26) }}
          >
            <Icon
              type={TypesIcon.GALLERY}
              viewBox="0 0 26.827 24"
              width={px(31.14)}
              height={px(27.74)}
            />

            <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Логотип. Открытка, …
            </p>
          </div>
          <div
            style={{
              marginLeft: px(-15),
              marginRight: px(-15),
            }}
          >
            <DynamicImageSlider
              items={[
                {
                  label: 'Логотип',
                  key: 'logo',
                  src: getAttachment(fields, 'logo')?.src,
                  id: getAttachment(fields, 'logo')?.id,
                  crop: {
                    width: 130,
                    height: 130,
                    style: {
                      borderRadius: px(15),
                    },
                  },
                },
                {
                  label: 'Открытка',
                  key: 'postcard',
                  src: getAttachment(fields, 'postcard')?.src,
                  id: getAttachment(fields, 'postcard')?.id,
                  crop: {
                    width: 141,
                    height: 110,
                  },
                },
                {
                  label: 'Обложка',
                  key: 'banner',
                  src: getAttachment(fields, 'banner')?.src,
                  id: getAttachment(fields, 'banner')?.id,
                  crop: {
                    width: 320,
                    height: 183,
                  },
                },
              ]}
              onEditModalClose={files => updateAttachments({ ...fields, attachments: files })}
            />
          </div>

          <div
            className="flex flex-row items-center"
            style={{ gap: px(16.86), marginTop: px(26), marginBottom: px(23.26) }}
          >
            <Icon
              type={TypesIcon.GALLERY}
              viewBox="0 0 26.827 24"
              width={px(31.14)}
              height={px(27.74)}
            />

            <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Галерея
            </p>
          </div>

          <div
            style={{
              marginLeft: px(-15),
              marginRight: px(-15),
              marginBottom: px(40),
            }}
          >
            <DynamicImageSlider
              items={fields?.gallery?.map(({ src, first, id }) => ({ src, first: !!first, id }))}
              onEditModalClose={files => updateAttachments({ ...fields, gallery: files }, true)}
            />
          </div>

          <p
            style={{
              fontSize: px(32),
              lineHeight: px(43),
            }}
            className="whitespace-pre-wrap  font-light"
          >
            Карты. Схемы. …
          </p>
          <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
            Дополнительные материалы
            <br />
            улучшат привлекательность и сервис
          </p>

          <div
            style={{
              marginTop: px(20),
              marginBottom: px(40),
              marginLeft: px(-15),
              marginRight: px(-15),
            }}
          >
            <DynamicImageSlider
              items={fields?.schemas?.map(src => ({
                src,
              }))}
              onEdit={() => {
                setFields(prevFields => {
                  updateCompetition(dispatch, competition, prevFields);
                  updateProfileFunction();
                  navigate(`/schemas`, {
                    state: { competition, fields: prevFields, schemasIndex },
                  });
                  return prevFields;
                });
              }}
              onAdd={async () => {
                setFields(prevFields => {
                  updateCompetition(dispatch, competition, prevFields);
                  updateProfileFunction();
                  navigate(`/schemas`, {
                    state: { competition, fields: prevFields, schemasIndex: -1 },
                  });
                  return prevFields;
                });
              }}
              crop={{
                width: 141,
                height: 216,
              }}
              onSwipe={setSchemasIndex}
            />
          </div>

          <p
            style={{
              fontSize: px(32),
              lineHeight: px(43),
            }}
            className="whitespace-pre-wrap  font-light"
          >
            Протоколы
          </p>
          <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
            Дополнительные материалы
            <br />
            улучшат привлекательность и сервис
          </p>

          <div
            style={{
              marginTop: px(20),
              marginBottom: px(40),
              marginLeft: px(-15),
              marginRight: px(-15),
            }}
          >
            <DynamicImageSlider
              items={fields?.protocols?.map(src => ({
                src,
              }))}
              onEdit={() => {
                setFields(prevFields => {
                  updateCompetition(dispatch, competition, prevFields);
                  updateProfileFunction();
                  navigate(`/protocols`, {
                    state: { competition, fields: prevFields, protocolsIndex },
                  });
                  return prevFields;
                });
              }}
              onAdd={async () => {
                setFields(prevFields => {
                  updateCompetition(dispatch, competition, prevFields);
                  updateProfileFunction();
                  navigate(`/protocols`, {
                    state: { competition, fields: prevFields, protocolsIndex: -1 },
                  });
                  return prevFields;
                });
              }}
              crop={{
                width: 141,
                height: 216,
              }}
              onSwipe={setProtocolsIndex}
            />
          </div>
          <div className="relative">
            <div id="contacts" className="absolute" style={{ top: px(-60) }} />
          </div>
          <p
            className="whitespace-pre-wrap font-light"
            style={{ fontSize: px(32), lineHeight: px(43) }}
          >
            Контакты
          </p>
          <p
            className="whitespace-pre-wrap font-normal"
            style={{ fontSize: px(15), lineHeight: px(20) }}
          >
            Страница станет доступна миру,
            <br />а доверие и уверенность возрастет
          </p>
          <form
            style={{
              paddingBottom: px(65),
              gap: px(10),
              marginTop: px(20),
            }}
            className="flex flex-col"
          >
            <StyledInput
              isBorder
              id={1}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.country}
              onChange={e =>
                setFields({
                  ...fields,
                  contacts: {
                    ...fields.contacts,
                    country: e.target.value,
                    region: '',
                    district: '',
                  },
                })
              }
              options={['Россия', 'Беларусь', 'Казахстан']}
              title="Страна"
              textOpacity={50}
              placeholder="Выбор из списка"
              placeholderOpacity
            />
            <StyledInput
              isBorder
              id={2}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.region}
              onChange={e => {
                const newFields = {
                  ...fields,
                  contacts: {
                    ...fields.contacts,
                    region: e.target.value,
                    district: '',
                  },
                };
                setFields(newFields);
              }}
              options={optionAreaDistrictFilter(2, fields?.contacts?.country)}
              title="Регион"
              textOpacity={50}
              placeholder="Выбор из списка"
              placeholderOpacity
              disabled={
                fields?.contacts?.country === 'Беларусь' ||
                fields?.contacts?.country === 'Казахстан' ||
                !fields?.contacts?.country
              }
            />
            <StyledInput
              isBorder
              id={3}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.district}
              onChange={e =>
                setFields({ ...fields, contacts: { ...fields.contacts, district: e.target.value } })
              }
              options={optionAreaDistrictFilter(3, fields?.contacts?.country)}
              title="Область"
              textOpacity={50}
              placeholder="Выбор из списка"
              placeholderOpacity
              disabled={
                !fields?.contacts?.country ||
                (fields?.contacts?.country === 'Россия' && !fields?.contacts?.region)
              }
            />
            <StyledInput
              isBorder
              id={4}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.town}
              onChange={e =>
                setFields({ ...fields, contacts: { ...fields.contacts, town: e.target.value } })
              }
              title="Город. Поселок"
              textOpacity={50}
              placeholder=""
              placeholderOpacity
            />
            <StyledInput
              isBorder
              id={5}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.street}
              onChange={e =>
                setFields({ ...fields, contacts: { ...fields.contacts, street: e.target.value } })
              }
              title="Улица, дом, корпус, ..."
              textOpacity={50}
              placeholder="Ввод через запятую"
              placeholderOpacity
            />
            <StyledInput
              isBorder
              id={6}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.mainPhone}
              onChange={e =>
                setFields({
                  ...fields,
                  contacts: { ...fields.contacts, mainPhone: e.target.value },
                })
              }
              title="Телефон 1"
              textOpacity={50}
              placeholder={
                fields?.contacts?.country === 'Беларусь'
                  ? '+375 (XX) XXX XX XX'
                  : '+7 (XXX) XXX XX XX'
              }
              placeholderOpacity
              phoneInput
              bigTitle
              withDatePicker
              timePhone={{ hour: fields?.contacts?.mainPhoneStartTime }}
              endTimePhone={{ hour: fields?.contacts?.mainPhoneEndTime }}
              openPicker={openPicker}
            />
            <StyledInput
              isBorder
              id={7}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.secondaryPhone}
              onChange={e =>
                setFields({
                  ...fields,
                  contacts: { ...fields.contacts, secondaryPhone: e.target.value },
                })
              }
              title="Телефон 2"
              textOpacity={50}
              placeholder={
                fields?.contacts?.country === 'Беларусь'
                  ? '+375 (XX) XXX XX XX'
                  : '+7 (XXX) XXX XX XX'
              }
              placeholderOpacity
              phoneInput
              bigTitle
              withDatePicker
              timePhone={{ hour: fields?.contacts?.secondaryPhoneStartTime }}
              endTimePhone={{ hour: fields?.contacts?.secondaryPhoneEndTime }}
              openPicker={openPicker}
            />
            <div
              aria-hidden
              onClick={() => {
                if (activeType === 'competition')
                  setFields(prevFields => {
                    updateCompetition(dispatch, competition, prevFields);
                    updateProfileFunction();
                    setTimeout(() => navigate('/add-email'), 0);
                    return prevFields;
                  });
              }}
            >
              <StyledInput
                title="Почта электронная"
                placeholder="XXXX@XXX..."
                value={fields?.contacts?.email}
                textOpacity={50}
                placeholderOpacity={50}
                onChange={() => {}}
                disabled={activeType === 'administeredCompetition'}
              />
            </div>
            <StyledInput
              isBorder
              id={9}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.whatsAppLink}
              onChange={e => {
                const { value } = e.target;
                const pattern = /^https:\/\/wa\.me\/\d+$/;
                if (!value || pattern.test(value)) {
                  setLinksValid(prev => ({ ...prev, whatsapp: true }));
                } else {
                  setLinksValid(prev => ({ ...prev, whatsapp: false }));
                }
                setFields({
                  ...fields,
                  contacts: { ...fields?.contacts, whatsAppLink: value },
                });
              }}
              error={!linksValid?.whatsapp}
              textOpacity={50}
              title="Ссылка на чат в WhatsApp"
              placeholder="https://wa.me/74951479784"
              placeholderOpacity
              className="dynamic-placeholder"
              style={{ '--ph-size': px(17) }}
            />
            <StyledInput
              isBorder
              id={10}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.telegramLink}
              onChange={e => {
                const { value } = e.target;
                const pattern = /^https:\/\/t\.me\/\w+$/;
                if (!value || pattern.test(value)) {
                  setLinksValid(prev => ({ ...prev, telegram: true }));
                } else {
                  setLinksValid(prev => ({ ...prev, telegram: false }));
                }
                setFields({
                  ...fields,
                  contacts: { ...fields?.contacts, telegramLink: value },
                });
              }}
              error={!linksValid?.telegram}
              title="Ссылка на чат в Telegram"
              textOpacity={50}
              placeholder="https://t.me/username"
              placeholderOpacity
              className="dynamic-placeholder"
              style={{ '--ph-size': px(17) }}
            />
            <StyledInput
              isBorder
              id={11}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.viberLink.replace('https://www.viber.com/', '')}
              onChange={e => {
                const { value } = e.target;
                const pattern = /^viber:\/\/chat\?number=\+\d+$/;
                if (!value || pattern.test(value)) {
                  setLinksValid(prev => ({ ...prev, viber: true }));
                } else {
                  setLinksValid(prev => ({ ...prev, viber: false }));
                }
                setFields({
                  ...fields,
                  contacts: { ...fields?.contacts, viberLink: `https://www.viber.com/${value}` },
                });
              }}
              error={!linksValid?.viber}
              title="Ссылка на чат в Viber"
              textOpacity={50}
              placeholder="viber://chat?number=+7495..."
              placeholderOpacity
              className="dynamic-placeholder"
              style={{ '--ph-size': px(17) }}
            />
            <StyledInput
              isBorder
              id={12}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.coordinates}
              onChange={e => {
                const { value } = e.target;
                const pattern = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/;
                setCoordinatesValid(!value || pattern.test(value));
                setFields({
                  ...fields,
                  contacts: { ...fields.contacts, coordinates: value },
                });
              }}
              title="Геолокация. Координаты"
              textOpacity={50}
              placeholder="Прикрепить"
              placeholderOpacity
              bluePlaceholder
            />
            <StyledInput
              isBorder
              id={13}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.socialPageLink}
              onChange={e =>
                setFields({
                  ...fields,
                  contacts: { ...fields.contacts, socialPageLink: e.target.value },
                })
              }
              title="Страница в соц. сети"
              textOpacity={50}
              placeholder="Прикрепить"
              placeholderOpacity
              bluePlaceholder
            />
            <StyledInput
              isBorder
              id={14}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.websiteLink}
              onChange={e =>
                setFields({
                  ...fields,
                  contacts: { ...fields.contacts, websiteLink: e.target.value },
                })
              }
              title="Web-страница сайта"
              textOpacity={50}
              placeholder="Прикрепить"
              placeholderOpacity
              bluePlaceholder
            />
            <StyledInput
              id={15}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.contacts?.cabinetId}
              onChange={() => {}}
              title="ID кабинета"
              textOpacity={50}
              placeholder=""
              bigTitle
              placeholderOpacity
              disabled
            />
            <StyledInput
              id={16}
              country={fields?.contacts?.country || 'Россия'}
              value={fields?.createdById}
              onChange={() => {}}
              title="ID кабинета Управляющего"
              textOpacity={50}
              placeholder=""
              bigTitle
              placeholderOpacity
              disabled
            />
          </form>

          <ScrollButtonsContainer>
            <CircleButton
              onClick={() => setFields(getInitialFields(competition))}
              icon={{
                type: TypesIcon.ROUNDEDRETURN,
                viewBox: '0 0 28.451 26.164',
                width: px(28.451),
                height: px(26.164),
              }}
            />
          </ScrollButtonsContainer>
        </div>
      </div>
    </>
  );
};
export default CompetitionForm;
