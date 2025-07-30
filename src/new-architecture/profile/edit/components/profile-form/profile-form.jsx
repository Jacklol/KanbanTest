/* eslint-disable no-shadow */
import { getProfileById } from '@actions/profile';
import { getProfileById as getProfileByIdRequest } from '@api/profile';
import ad7Image from '@assets/images/ads/7.png';
import { Checkboxes, Footer, LoaderComponent, SettingProfileTitles } from '@components';
import { StyledInput } from '@components/styled-input';
import { AreaAndDistrictOptions, profileTypes } from '@constants/Component';
import { addLeadingZeros, getFormatDate } from '@constants/Function';
import { authActiveType } from '@selectors/auth';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { BackButton, DynamicImageSlider, Icon, InputWithMask } from '../../../../shared';
import { useProfile } from '../../../hooks';
import { mapProfileToFields } from './helpers/profile.helpers';
import { handleDeparturePhotos } from './services/handleDeparturePhotos';
import { handleDocumentsImage } from './services/handleDocumentsImage';
import {
  handleAchievementData,
  handlePassportDetails,
  updateProfile,
} from './services/profile.service';

export const ProfileForm = ({ profile }) => {
  const [fields, setFields] = useState();
  const [oldFields, setOldFields] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const activeType = useSelector(authActiveType);
  const location = useLocation();
  const { state, hash } = location;
  const { updateFunction: updateProfileFunction } = useProfile();
  const [linksValid, setLinksValid] = useState({
    viber: true,
    telegram: true,
    whatsapp: true,
  });

  const optionAreaDistrictFilter = (id, country) => {
    if (country === '') {
      return [];
    }
    return id === 2 && country === 'Россия'
      ? AreaAndDistrictOptions.russiaDistricts
      : id === 3 && country === 'Россия'
        ? AreaAndDistrictOptions.regionsAndAreas[fields?.region] || []
        : id === 3 && country === 'Беларусь'
          ? AreaAndDistrictOptions.belarusAreas
          : AreaAndDistrictOptions.kazachstanAreas;
  };

  const navigate = useNavigate();

  useLayoutEffect(() => {
    setFields(mapProfileToFields(profile));
    setOldFields(mapProfileToFields(profile));
  }, [profile]);

  const [rec1Error, setRec1Error] = useState(false);
  const [rec2Error, setRec2Error] = useState(false);

  const navigateBackRools = () => {
    if (state?.navigateBack === undefined) {
      navigate(`/profile`);
    }

    if (state?.navigateBack !== undefined) {
      navigate(state.navigateBack, { state });
    }
  };

  const administeredObjectGetProfile = () => {
    if (activeType !== undefined && activeType === profileTypes.ADMINISTERED_OBJECT) {
      dispatch(getProfileById({ id: profile?.id }));
    }
  };

  const saveFields = async data => {
    await updateProfile(dispatch, data, oldFields, profile?.id);
    // await updateProfileFunction();
    // await administeredObjectGetProfile();
  };

  console.log('fields', fields);

  const navigateBack = async () => {
    if (!isLoading) {
      const data = {
        ...fields,
        socials: {
          ...fields.socials,
          viberLink: linksValid.viber ? fields.socials.viberLink : '',
          whatsupLink: linksValid.whatsapp ? fields.socials.whatsupLink : '',
          telegramLink: linksValid.telegram ? fields.socials.telegramLink : '',
        },
      };

      setIsLoading(true);
      await saveFields(data);
      setIsLoading(false);
      navigateBackRools();
    }
  };

  useEffect(() => {
    const rec1 = fields?.recommends?.[0];
    const rec2 = fields?.recommends?.[1];

    (async () => {
      if (rec1)
        getProfileByIdRequest({ id: rec1 })
          ?.then(({ data }) => setRec1Error(!data))
          ?.catch(() => setRec1Error(true));
      if (rec2)
        getProfileByIdRequest({ id: rec2 })
          ?.then(({ data }) => setRec2Error(!data))
          ?.catch(() => setRec2Error(true));
    })();
  }, [JSON.stringify(fields?.recommends)]);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        const yOffset = -60;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }, 0);
    }
  }, [hash]);

  return (
    <>
      {isLoading && <LoaderComponent />}
      <div className="fixed top-0 z-10 w-full bg-[white]">
        <BackButton onClick={navigateBack} />
      </div>
      <div
        style={{
          paddingBottom: px(80),
          paddingTop: px(79),
        }}
      >
        <div style={{ paddingRight: px(15), paddingLeft: px(15), marginBottom: px(18) }}>
          <p
            style={{
              fontSize: px(32),
              lineHeight: px(32),
            }}
            className="whitespace-pre-wrap  font-light"
          >
            Личная информация
          </p>
          <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
            Работа с сервисом будет возможна, если Вы заполните все формы
          </p>
        </div>

        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <StyledInput
            title="Имя"
            placeholder="Введите имя..."
            value={fields?.name}
            onChange={e => setFields({ ...fields, name: e.target.value })}
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
          />
          <StyledInput
            title="Фамилия"
            placeholder="Введите фамилию..."
            value={fields?.surname}
            onChange={e => setFields({ ...fields, surname: e.target.value })}
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
          />
          {fields?.phone && (
            <StyledInput
              title="Телефон (логин)"
              value={fields?.phone}
              isMarginBottom
              textOpacity={50}
              placeholderOpacity={50}
              phoneInput
              disabled
            />
          )}
          <div
            aria-hidden
            onClick={() => {
              if (activeType !== profileTypes.ADMINISTERED_PROFILE) {
                setFields(prevFields => {
                  updateProfile(dispatch, prevFields, profile?.id);
                  updateProfileFunction();
                  if (activeType === profileTypes.ADMINISTERED_PROFILE)
                    dispatch(getProfileById({ id: profile?.id }));
                  navigate(`/add-email`);
                  return prevFields;
                });
              }
            }}
          >
            <StyledInput
              title="Почта электронная"
              placeholder="Введите адрес электр..."
              value={fields?.email}
              isMarginBottom
              textOpacity={50}
              placeholderOpacity={50}
              onChange={() => {}}
              disabled
            />
          </div>
          <StyledInput
            isBorder
            id={1}
            country={fields?.country || 'Россия'}
            value={fields?.country}
            isMarginBottom
            onChange={e =>
              setFields({
                ...fields,
                country: e.target.value,
                region: '',
                district: '',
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
            country={fields?.country || 'Россия'}
            value={fields?.region}
            onChange={e => {
              const newFields = {
                ...fields,
                region: e.target.value,
                district: '',
              };
              setFields(newFields);
            }}
            options={optionAreaDistrictFilter(2, fields?.country)}
            title="Регион"
            textOpacity={50}
            placeholder="Выбор из списка"
            placeholderOpacity={50}
            isMarginBottom
            disabled={
              fields?.country === 'Беларусь' || fields?.country === 'Казахстан' || !fields?.country
            }
          />
          <StyledInput
            isBorder
            id={3}
            country={fields?.country || 'Россия'}
            value={fields?.district}
            onChange={e => setFields({ ...fields, district: e.target.value })}
            isMarginBottom
            options={optionAreaDistrictFilter(3, fields?.country)}
            title="Область"
            textOpacity={50}
            placeholder="Выбор из списка"
            placeholderOpacity
            disabled={!fields?.country || (fields?.country === 'Россия' && !fields?.region)}
          />
          <StyledInput
            title="Город"
            placeholder="Город проживания"
            value={fields?.town}
            onChange={e => setFields({ ...fields, town: e.target.value })}
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
          />
          <InputWithMask
            title="Дата рождения"
            value={fields?.birthDate || ''}
            onChange={birthDate =>
              setFields({
                ...fields,
                birthDate,
              })
            }
            isBorder
            mask="99.99.9999"
            maskChar="0"
            style={{
              marginBottom: px(10),
            }}
          />

          <p
            className="font-normal"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              paddingTop: px(18),
            }}
          >
            Документы. Паспорт
          </p>
          <p
            className="font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              paddingBottom: px(30),
            }}
          >
            Для сложных бронирований и аренды
          </p>
          <div
            className="flex min-w-full items-center"
            style={{
              gap: px(21.9),
              paddingBottom: px(5),
              marginBottom: px(18),
            }}
          >
            <Icon
              type={TypesIcon.PASSPORT}
              viewBox="0 0 26.116 34.821"
              width={px(26.116)}
              height={px(34.821)}
            />
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Паспорт
            </p>
          </div>
          <InputWithMask
            title="Серия и номер"
            value={fields?.passportDetails?.passportNumber || ''}
            onChange={passportNumber =>
              setFields({
                ...fields,
                passportDetails: { ...fields?.passportDetails, passportNumber },
              })
            }
            isBorder
            mask="** 99 999999"
            maskChar="X"
            style={{
              marginBottom: px(10),
            }}
          />
          <StyledInput
            title="Кем выдан"
            placeholder="Подразделение..."
            value={fields?.passportDetails?.issuedBy}
            onChange={e =>
              setFields({
                ...fields,
                passportDetails: { ...fields?.passportDetails, issuedBy: e.target.value },
              })
            }
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
          />
          <InputWithMask
            title="Дата выдачи"
            value={fields?.passportDetails?.issueDate || ''}
            onChange={issueDate =>
              setFields({
                ...fields,
                passportDetails: { ...fields?.passportDetails, issueDate },
              })
            }
            isBorder
            mask="99.99.9999"
            maskChar="0"
            style={{
              marginBottom: px(10),
            }}
          />
          <InputWithMask
            title="Код подразделения"
            value={fields?.passportDetails?.divisionCode || ''}
            onChange={divisionCode =>
              setFields({
                ...fields,
                passportDetails: { ...fields?.passportDetails, divisionCode },
              })
            }
            isBorder
            mask="999-999"
            maskChar="X"
            style={{
              marginBottom: px(10),
            }}
          />

          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              marginTop: px(4),
              marginLeft: px(17),
              marginBottom: px(15),
            }}
            className="font-normal text-[black] opacity-50 "
          >
            Копия первого разворота
          </p>

          <div
            style={{
              marginLeft: px(-15),
              marginRight: px(-15),
            }}
          >
            <DynamicImageSlider
              items={[
                {
                  key: 'passport',
                  src: fields?.passportDetails?.image,
                  imageId: fields?.passportDetails?.imageId,
                },
              ]}
              onEditModalClose={files => {
                const data = {
                  ...fields,
                  passportDetails: { ...fields?.passportDetails, image: files?.[0]?.src },
                };
                handlePassportDetails(fields, data, setFields, profile.id);
              }}
            />
          </div>

          <div
            className="flex min-w-full items-center"
            style={{
              gap: px(27),
              paddingBottom: px(27),
              marginTop: px(24),
            }}
          >
            <Icon
              type={TypesIcon.DOCUMENT}
              viewBox="0 0 20.819 27.331"
              width={px(20.819)}
              height={px(27.331)}
            />
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Документы
            </p>
          </div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              marginBottom: px(10),
            }}
            className="text-center font-normal opacity-50"
          >
            Лицензии. Права. Прочее…
          </p>
          <div
            style={{
              marginRight: px(-15),
              marginLeft: px(-15),
            }}
          >
            <DynamicImageSlider
              buttonAddDisabled={fields?.documents.length >= 4}
              items={fields?.documents?.map?.(({ src, first, id }) => ({
                src,
                first: !!first,
                id,
              }))}
              onEditModalClose={files => {
                const data = {
                  ...fields,
                  documents: files,
                };
                handleDocumentsImage(fields, data, setFields, profile.id);
              }}
            />
          </div>
          <div
            style={{
              paddingTop: px(29),
              paddingBottom: px(10),
            }}
          >
            <p
              id="registration-card"
              className="font-normal"
              style={{
                scrollMarginTop: px(60),
                fontSize: px(20),
                lineHeight: px(26),
                paddingTop: px(29),
                marginTop: px(-29),
              }}
            >
              Регистрационная карта
            </p>
            <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
              Гарантии для сложных бронирований
            </p>
          </div>

          <div
            className="flex min-w-full items-center"
            style={{
              gap: px(17),
              paddingBottom: px(31.3),
              marginTop: px(27),
            }}
          >
            <Icon
              type={TypesIcon.GALLERY}
              viewBox="0 0 26.827 23.512"
              width={px(31.14)}
              height={px(27.74)}
            />
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Фотографии
            </p>
          </div>

          <p
            className="font-normal opacity-50"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              marginLeft: px(18),
              marginBottom: px(10),
            }}
          >
            Фото ваших выездов, ...{' '}
          </p>
          <div
            style={{
              marginRight: px(-15),
              marginLeft: px(-15),
            }}
          >
            <DynamicImageSlider
              buttonAddDisabled={fields?.departures.length >= 4}
              items={fields?.departures?.map?.(({ src, first, id }) => ({
                src,
                first: !!first,
                id,
              }))}
              onEditModalClose={files =>
                handleDeparturePhotos(
                  fields,
                  { ...fields, departures: files },
                  setFields,
                  profile.id,
                )
              }
            />
          </div>
          <SettingProfileTitles
            gap={px(17)}
            bottom={px(24)}
            top={px(27)}
            iconType={TypesIcon.PERSONINCIRCLE}
            iconViewBox="0 0 30.936 30.936"
            iconWidth={px(30.5)}
            iconHeight={px(30.936)}
            title="Рекомендации"
          />

          <StyledInput
            title="ID кабинета"
            error={rec1Error}
            placeholder="Введите ID кабинета"
            value={fields?.recommends?.[0]}
            onChange={e =>
              setFields({
                ...fields,
                recommends: [e.target.value, fields?.recommends?.[1]],
              })
            }
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
            numberType
          />
          <StyledInput
            title="ID кабинета"
            error={rec2Error}
            placeholder="Введите ID кабинета"
            value={fields?.recommends?.[1]}
            onChange={e =>
              setFields({
                ...fields,
                recommends: [fields?.recommends?.[0], e.target.value],
              })
            }
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
            numberType
          />

          <SettingProfileTitles
            gap={px(17.8)}
            bottom={px(23)}
            top={px(17)}
            iconType={TypesIcon.REWARD}
            iconViewBox="0 0 30.198 30.936"
            iconWidth={px(30.2)}
            iconHeight={px(30.94)}
            title="Спортивные достижения"
          />

          <StyledInput
            title="Спортивная команда"
            placeholder="Название или ссылка"
            value={fields?.sportAchivments?.team}
            onChange={e =>
              setFields({
                ...fields,
                sportAchivments: { ...fields?.sportAchivments, team: e.target.value },
              })
            }
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
          />
          <StyledInput
            title="Спортивный клуб"
            placeholder="Название или ссылка"
            value={fields?.sportAchivments?.club}
            onChange={e =>
              setFields({
                ...fields,
                sportAchivments: { ...fields?.sportAchivments, club: e.target.value },
              })
            }
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
          />

          <p
            className="font-normal opacity-50"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              paddingTop: px(4),
              paddingBottom: px(10),
              paddingLeft: px(18),
            }}
          >
            Книжка спортсмена
          </p>
          <div
            style={{
              marginRight: px(-15),
              marginLeft: px(-15),
              marginBottom: px(24),
            }}
          >
            <DynamicImageSlider
              items={[
                {
                  key: 'sport',
                  src: fields?.sportAchivments?.image,
                },
              ]}
              onEditModalClose={files =>
                handleAchievementData(
                  fields,
                  { ...fields, sportAchivments: { ...fields?.sportAchivments, image: files } },
                  setFields,
                  profile.id,
                )
              }
            />
          </div>

          <StyledInput
            title="Дата регистрации"
            placeholder=""
            value={getFormatDate(profile?.departure?.createdAt, true)}
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
            disabled
            withoutPaddingLeft
          />
          <StyledInput
            title="Номер личного кабинета"
            placeholder=""
            value={profile?.id ? `ID: ${addLeadingZeros(profile?.id)} ` : 'ID:'}
            isMarginBottom
            textOpacity={50}
            placeholderOpacity={50}
            disabled
            withoutPaddingLeft
          />

          <SettingProfileTitles
            gap={px(16.4)}
            bottom={px(26)}
            top={px(12)}
            iconType={TypesIcon.MAIL}
            iconViewBox="0 0 31.611 22.227"
            iconWidth={px(31.61)}
            iconHeight={px(22.23)}
            title="Ваша соц. сеть"
          />

          <div className="flex flex-row">
            <div
              style={{
                width: px(255),
              }}
            >
              <StyledInput
                title="WhatsApp"
                placeholder="https://wa.me/74951479784"
                value={fields?.socials?.whatsupLink}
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
                    socials: { ...fields?.socials, whatsupLink: value },
                  });
                }}
                isMarginBottom
                error={!linksValid?.whatsapp}
                textOpacity={50}
                placeholderOpacity={50}
                className="dynamic-placeholder"
                style={{ '--ph-size': px(17) }}
              />
              <StyledInput
                title="Telegram"
                placeholder="https://t.me/username"
                value={fields?.socials?.telegramLink}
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
                    socials: { ...fields?.socials, telegramLink: value },
                  });
                }}
                error={!linksValid?.telegram}
                isMarginBottom
                textOpacity={50}
                placeholderOpacity={50}
                className="dynamic-placeholder"
                style={{ '--ph-size': px(17) }}
              />
              <StyledInput
                title="Viber"
                placeholder="viber://chat?number=+7495..."
                value={fields?.socials?.viberLink.replace('https://www.viber.com/', '')}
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
                    socials: { ...fields?.socials, viberLink: value },
                  });
                }}
                isMarginBottom
                error={!linksValid?.viber}
                textOpacity={50}
                placeholderOpacity={50}
                className="dynamic-placeholder"
                style={{ '--ph-size': px(17) }}
              />
            </div>
            <div
              className="flex-column flex  justify-center "
              style={{
                gap: px(53),
                height: px(200),
              }}
            >
              <Checkboxes
                handleInputChange={v =>
                  setFields({
                    ...fields,
                    socials: { ...fields?.socials, [v]: !fields?.socials?.[v] },
                  })
                }
                checkboxes={{
                  whatsupLinkVisible: fields?.socials?.whatsupLinkVisible,
                  telegramLinkVisible: fields?.socials?.telegramLinkVisible,
                  viberLinkVisible: fields?.socials?.viberLinkVisible,
                }}
              />
            </div>
          </div>
        </div>
        <section className="home__ad home__ad--2">
          <div className="container">
            <Link to="/" target="_blank" className="pointer-events-none">
              <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
            </Link>
          </div>
        </section>
        <div
          style={{
            marginTop: px(10),
            marginBottom: px(-80),
          }}
        >
          <Footer />
        </div>
      </div>
    </>
  );
};

export default ProfileForm;
