import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { getProfile, profilePassport, profileSocials, updateProfile } from '../../actions/profile';
import { addRecommendation, deleteRecommendation } from '../../actions/recommendation';
import { addAchievement } from '../../actions/achievement';
import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
} from '../../assets/images/slider/1.png';
import { Footer, Header, Main, RoundedButton, Slider } from '../../components';
import { Icon } from '../../components/Icon';
import SettingProfileAddPhoto from '../../components/setting-profile-add-photo';
import SettingProfileInfo from '../../components/setting-profile-info';
import SettingProfileTitles from '../../components/setting-profile-titles';
import {
  settingsProfilePagePlaceholderNetwork as placeholderNetwork,
  settingsProfilePagePlaceholderOthers as placeholderOthers,
  settingsProfilePagePlaceholderPassport as placeholderPassport,
  settingsProfilePagePlaceholdersPersonalInfo as placeholdersPersonalInfo,
  settingsProfile,
  settingsProfilePageTitleOthers as titleOthers,
  settingsProfilePageTitlesNetwork as titlesNetwork,
  settingsProfilePageTitlesPassport as titlesPassport,
  settingsProfilePageTitlesPersonalInfo as titlesPersonalInfo,
  settingsProfilePageTitlesSport as titlesSport,
  settingsProfilePageValuesOthers as valuesOthers,
} from '../../constants/Component/index';
import { px } from '../../constants/Px';
import { profileSelector } from '../../selectors/profile';
import { TypesIcon } from '../../types/TypesIcon';
import { Link } from 'react-router-dom';

export const SettingsProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const [inputsPersonalInfo, setInputsPersonalInfo] = useState({
    name: profile?.name,
    surname: profile?.surname,
    phone: profile?.phone,
    email: profile?.email,
    country: profile?.country,
    town: profile?.town,
  });
  const [inputsPassport, setInputsPassport] = useState({
    passportNumber: profile?.passportDetails?.passportNumber,
    issuedBy: profile?.passportDetails?.issuedBy,
    issueDate: profile?.passportDetails?.issueDate,
    divisionCode: profile?.passportDetails?.divisionCode,
  });

  const [inputRecomendation, setInputRecomendation] = useState({
    recommendedId: profile?.recommends?.[0]?.id || '',
    recommendedId2: profile?.recommends?.[0]?.id || '',
  });
  const [inputSport, setInputSport] = useState({
    club: profile?.sportAchivments?.club,
    team: profile?.sportAchivments?.team,
  });
  const [inputOthers, setInputOthers] = useState(valuesOthers);
  const [inputNetwork, setInputNetwork] = useState({
    telegramLink: profile?.socials?.telegramLink,
    viberLink: profile?.socials?.viberLink,
    whatsupLink: profile?.socials?.whatsupLink,
  });

  const onSubmitProfile = async () => {
    try {
      await dispatch(
        updateProfile({
          name: inputsPersonalInfo?.name,
          surname: inputsPersonalInfo?.surname,
          phone: inputsPersonalInfo?.phone,
          email: inputsPersonalInfo?.email,
          country: inputsPersonalInfo?.country,
          town: inputsPersonalInfo?.town,
        }),
      );
      await dispatch(
        profilePassport({
          passportNumber: inputsPassport?.passportNumber,
          issuedBy: inputsPassport?.issuedBy,
          issueDate: inputsPassport?.issueDate,
          divisionCode: inputsPassport?.divisionCode,
        }),
      );
      await dispatch(addRecommendation({ recommendedId: 1 }));
      await dispatch(addRecommendation({ recommendedId: 2 }));
      await dispatch(
        profileSocials({
          telegramLink: inputNetwork?.telegramLink,
          whatsappLink: inputNetwork?.whatsupLink,
          viberLink: inputNetwork?.viberLink,
        }),
      );
      await dispatch(
        addAchievement({
          club: inputSport?.club,
          team: inputSport?.team,
          image: inputSport?.image,
        }),
      );
      await dispatch(getProfile());
    } catch (error) {}
  };

  const navigateChangeEmail = () => {
    navigate('/add-email');
  };

  const handleNavigateBack = () => {
    navigate('/user-profile');
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <div className='h-[100vh]'>
      <div
        className='w-full flex flex-column justify-center '
        style={{
          height: px(60),
          paddingLeft: px(15),
        }}
      >
        <Icon
          type={TypesIcon.COLORBACK}
          viewBox='0 0 11.6 19.76'
          width={px(11.6)}
          height={px(19.76)}
          onClick={handleNavigateBack}
        />
      </div>
      <main
        style={{
          paddingRight: px(15),
          paddingLeft: px(15),
        }}
      >
        <p
          className='font-light'
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            paddingTop: px(20),
          }}
        >
          Личная информация
        </p>
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingRight: px(13),
          }}
          className='font-normal'
        >
          Работа с сервисом будет еще удобнее, если Вы заполните все формы
        </p>
        <div className='flex flex-col '>
          <SettingProfileInfo
            setValues={setInputsPersonalInfo}
            placeholders={placeholdersPersonalInfo}
            titles={titlesPersonalInfo}
            valuesObj={inputsPersonalInfo}
            isMarginBottom
            values={inputsPersonalInfo}
            navigateChangeEmail={navigateChangeEmail}
          />
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              paddingTop: px(16),
            }}
          >
            Документы. Паспорт
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              paddingBottom: px(30),
            }}
          >
            Для сложных бронирований и аренды
          </p>
          <SettingProfileTitles
            gap={px(21.9)}
            bottom={px(11)}
            iconType={TypesIcon.PASSPORT}
            iconViewBox={'0 0 26.116 34.821'}
            iconWidth={px(26.116)}
            iconHeight={px(34.821)}
            title={'Паспорт'}
          />
          <SettingProfileInfo
            setValues={setInputsPassport}
            titles={titlesPassport}
            values={inputsPassport}
            valuesObj={inputsPassport}
            isMarginBottom
            placeholders={placeholderPassport}
          />
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              marginTop: px(4),
              marginLeft: px(17),
              marginBottom: px(15),
            }}
            className='opacity-50 font-normal text-[black] '
          >
            Копия первого разворота
          </p>

          <SettingProfileAddPhoto />

          <SettingProfileTitles
            gap={px(27)}
            bottom={px(31)}
            iconType={TypesIcon.DOCUMENT}
            iconViewBox={'0 0 20.819 27.331'}
            iconWidth={px(20.819)}
            iconHeight={px(27.331)}
            title={'Документы'}
          />
          <SettingProfileTitles
            gap={px(27)}
            bottom={px(29.7)}
            iconType={TypesIcon.DOCUMENT}
            iconViewBox={'0 0 20.819 27.331'}
            iconWidth={px(20.819)}
            iconHeight={px(27.331)}
            title={'Документы'}
          />

          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              marginBottom: px(10),
            }}
            className='opacity-50 text-center font-normal'
          >
            Лицензии. Права. Прочее…
          </p>
          <div
            style={{
              marginRight: px(-15),
              marginLeft: px(-15),
            }}
          >
            <Slider
              images={[
                { type: 'image', src: sliderImage1 },
                { type: 'image', src: sliderImage2 },
                { type: 'image', src: sliderImage3 },
                { type: 'image', src: sliderImage4 },
              ]}
              sliderInRegistrationCard
            />
          </div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              marginBottom: px(10),
            }}
            className='opacity-50 text-center font-normal'
          >
            Лицензии. Права. Прочее…
          </p>
          <div
            style={{
              marginRight: px(-15),
              marginLeft: px(-15),
            }}
          >
            <Slider
              images={[
                { type: 'image', src: sliderImage1 },
                { type: 'image', src: sliderImage2 },
                { type: 'image', src: sliderImage3 },
              ]}
              sliderInRegistrationCard
            />
          </div>

          <div
            style={{
              paddingTop: px(27),
              paddingBottom: px(34),
            }}
          >
            <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
              Регистрационная карта
            </p>
            <p className='font-normal' style={{ fontSize: px(15), lineHeight: px(20) }}>
              Гарантия для сложных бронирований
            </p>
          </div>

          <SettingProfileTitles
            gap={px(17)}
            bottom={px(31.3)}
            iconType={TypesIcon.GALLERY}
            iconViewBox={'0 0 26.827 23.512'}
            iconWidth={px(31.14)}
            iconHeight={px(27.74)}
            title={'Фотографии (не > 4 шт.)'}
          />

          <p
            className='font-normal opacity-50'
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
              height: px(290),
              marginLeft: px(-15),
              marginRight: px(-15),
            }}
            className='grid grid-cols-2 grid-rows-2 '
          >
            <div>
              <img className='w-full h-full' src={sliderImage1} alt='photo' />
            </div>
            <div>
              <img className='w-full h-full' src={sliderImage1} alt='photo' />
            </div>
            <div>
              <img className='w-full h-full' src={sliderImage1} alt='photo' />
            </div>

            <div className='flex justify-center items-center w-full h-full  '>
              <RoundedButton
                bgShadow
                style={{
                  width: px(50),
                  height: px(50),
                }}
                className='flex justify-center items-center'
              >
                <Icon
                  type={TypesIcon.GALLERY}
                  viewBox='0 0 26.827 23.512'
                  width={px(26.83)}
                  height={px(23.51)}
                />
              </RoundedButton>
            </div>
          </div>
          <SettingProfileTitles
            gap={px(17)}
            bottom={px(8)}
            top={px(27)}
            iconType={TypesIcon.PERSONINCIRCLE}
            iconViewBox={'0 0 30.936 30.936'}
            iconWidth={px(30.5)}
            iconHeight={px(30.936)}
            title={'Рекомендации'}
          />

          <SettingProfileInfo
            isSettingsProfilePage
            setValues={setInputRecomendation}
            onePlaceholder={'Введите ID кабинета'}
            valuesObj={inputRecomendation}
            values={inputRecomendation}
            isMarginBottom
          />

          <SettingProfileTitles
            gap={px(17.8)}
            bottom={px(10)}
            top={px(19)}
            iconType={TypesIcon.REWARD}
            iconViewBox={'0 0 30.198 30.936'}
            iconWidth={px(30.2)}
            iconHeight={px(30.94)}
            title={'Спортивные достижения'}
          />
          <SettingProfileInfo
            setValues={setInputSport}
            values={inputSport}
            isMarginBottom
            titles={titlesSport}
            valuesObj={inputSport}
            onePlaceholder={'Название или ссылка'}
          />
          <SettingProfileTitles
            gap={px(17.8)}
            bottom={px(7)}
            top={px(17)}
            iconType={TypesIcon.REWARD}
            iconViewBox={'0 0 30.198 30.936'}
            iconWidth={px(30.2)}
            iconHeight={px(30.94)}
            title={'Спортивные достижения'}
          />
          <SettingProfileInfo
            setValues={setInputSport}
            values={inputSport}
            isMarginBottom
            titles={titlesSport}
            valuesObj={inputSport}
            onePlaceholder={'Название или ссылка'}
          />

          <p
            className='font-normal opacity-50'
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

          <SettingProfileAddPhoto withBgImage />

          <SettingProfileTitles
            gap={px(21.9)}
            bottom={px(11)}
            iconType={TypesIcon.PASSPORT}
            iconViewBox={'0 0 26.116 34.821'}
            iconWidth={px(26.116)}
            iconHeight={px(34.821)}
            title={'Другое'}
          />
          <SettingProfileTitles
            gap={px(21.9)}
            bottom={px(6)}
            iconType={TypesIcon.PASSPORT}
            iconViewBox={'0 0 26.116 34.821'}
            iconWidth={px(26.116)}
            iconHeight={px(34.821)}
            title={'Другое'}
          />

          <SettingProfileInfo
            setValues={setInputOthers}
            values={inputOthers}
            valuesObj={valuesOthers}
            titles={titleOthers}
            isMarginBottom
            isBigMarginBottom
            placeholders={placeholderOthers}
          />

          <SettingProfileTitles
            gap={px(16.4)}
            bottom={px(11)}
            top={px(17)}
            iconType={TypesIcon.MAIL}
            iconViewBox={'0 0 31.611 22.227'}
            iconWidth={px(31.61)}
            iconHeight={px(22.23)}
            title={'Ваша соц. сеть'}
          />
          <SettingProfileTitles
            gap={px(16.4)}
            bottom={px(12.8)}
            top={px(15)}
            iconType={TypesIcon.MAIL}
            iconViewBox={'0 0 31.611 22.227'}
            iconWidth={px(31.61)}
            iconHeight={px(22.23)}
            title={'Ваша соц. сеть'}
          />

          <div className='flex flex-row'>
            <div
              style={{
                width: px(255),
              }}
            >
              <SettingProfileInfo
                setValues={setInputNetwork}
                values={inputNetwork}
                valuesObj={inputNetwork}
                titles={titlesNetwork}
                isMarginBottom
                placeholders={placeholderNetwork}
              />
            </div>
            <div
              className='flex flex-column  justify-center'
              style={{
                gap: px(53),
              }}
            >
              {settingsProfile.map((item) => (
                <Link
                key={item?.id}
                  to={item?.id===2?`https://t.me/+375292222273`:item?.id===3? `https://msng.link/o?375293960244=vi`:`https://msng.link/o?3752922222273=wa`}
                  className={`${
                    inputNetwork[item] != ''
                      ? 'bg-[#0a84fe]'
                      : 'bg-white border-solid border-[1px] border-[#000]'
                  }`}
                  style={{
                    width: px(17),
                    height: px(17),
                    marginLeft: px(10),
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div
          style={{
            marginRight: px(-15),
            marginLeft: px(-15),
            marginTop: px(58),
          }}
        >
          <Footer />
        </div>
      </main>
    </div>
  );
};
