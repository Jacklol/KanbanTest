import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Footer, Header, StyledAvatar } from '../../components';
import { Icon } from '../../components/Icon';
import Banner from '../../components/banner';
import DraggableModal from '../../components/draggable-modal';
import { px } from '../../constants/Px';
import { profileSelector } from '../../selectors/profile';

export const UserProfile = () => {
  const navigate = useNavigate();

  const profile = useSelector(profileSelector);
  console.log('profile', profile);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const MenuOptions = [
    {
      id: 100,
      name: 'Вход по  паролю',
      iconName: 'PERSONALINFO',
      width: 22.47,
      height: 25.56,
      viewBox: '0 0 22.466 25.561',
      link: 'face-id',
    },
    {
      id: 1,
      name: 'Личная информация',
      iconName: 'PERSONALINFO',
      width: 22.47,
      height: 25.56,
      viewBox: '0 0 22.466 25.561',
      link: 'settings-profile',
    },
    {
      id: 2,
      name: 'Вход и Надежность',
      iconName: 'SECURITY',
      width: 26.13,
      height: 30.07,
      viewBox: '0 0 26.128 30.074',
      link: 'verify-face-id',
    },
    {
      id: 3,
      name: 'Уведомления. Копии',
      iconName: 'NOTIFICATION',
      width: 22.97,
      height: 27.56,
      viewBox: '0 0 22.968 27.562',
      link: 'notification',
    },
    {
      id: 4,
      name: 'Управление кабинетом',
      iconName: 'CONTROL',
      width: 28.47,
      height: 28.47,
      viewBox: '0 0 28.474 28.474',
      link: 'account-control',
    },
    {
      id: 5,
      name: 'Банковские карты',
      iconName: 'CARDS',
      width: 29.12,
      height: 23.08,
      viewBox: '0 0 29.117 23.077',
      link: 'add-card',
    },
    {
      id: 6,
      name: 'Финансы. Организации',
      iconName: 'FINANCE',
      width: 26.58,
      height: 28.74,
      viewBox: '0 0 27.58 29.737',
      link: 'finance',
    },
    {
      id: 7,
      name: 'Аналитика. Финансы',
      iconName: 'ANALYTICS',
      width: 27.15,
      height: 27.15,
      viewBox: '0 0 27.145 27.145',
      link: 'user-profile',
    },
    {
      id: 8,
      name: 'Подписки',
      iconName: 'SYBSCRIPTIONS',
      width: 25.83,
      height: 25.83,
      viewBox: '0 0 25.827 25.827',
      link: 'user-profile',
    },
    {
      id: 9,
      name: 'Клубные карты',
      iconName: 'CLUBCARTS',
      width: 27.41,
      height: 19.17,
      viewBox: '0 0 27.41 19.172',
      link: 'user-profile',
    },
    {
      id: 10,
      name: 'Сертификаты',
      iconName: 'SERTIFICATE',
      width: 23.19,
      height: 23.19,
      viewBox: '0 0 23.188 23.188',
      link: 'user-profile',
    },
    {
      id: 11,
      name: 'Чат с техподдержкой',
      iconName: 'SUPPORT',
      width: 24.96,
      height: 25.42,
      viewBox: '0 0 24.964 25.423',
      link: 'user-profile',
    },
    {
      id: 12,
      name: 'Обращения',
      iconName: 'APPEALS',
      width: 24.96,
      height: 25.42,
      viewBox: '0 0 24.964 25.423',
      link: 'appeals',
    },
    {
      id: 13,
      name: 'Позвонить нам',
      iconName: 'CALL',
      width: 27.27,
      height: 27.37,
      viewBox: '0 0 27.269 27.372',
      link: 'user-profile',
    },
    {
      id: 14,
      name: 'Мобильная версия',
      iconName: 'MOBILE',
      width: 25.68,
      height: 23.53,
      viewBox: '0 0 25.683 23.53',
      link: 'mobile',
    },
    {
      id: 15,
      name: 'Заблокировать кабинет',
      iconName: 'BLOCK',
      width: 21,
      height: 28,
      viewBox: '0 0 21 28',
      link: 'block-account',
    },
    {
      id: 16,
      name: 'Перевод кабинета',
      iconName: 'TRANSFER',
      width: 28.98,
      height: 26.08,
      viewBox: '0 0 30.48 27.582',
      link: 'translation-office',
    },
    {
      id: 17,
      name: 'Удалить кабинет',
      iconName: 'DELETE',
      width: 20.5,
      height: 25.23,
      viewBox: '0 0 20.5 25.231',
      link: 'delete-account',
    },
  ];

  const options = [
    { id: 1, name: 'Игра. Отдых. Услуги' },
    { id: 2, name: 'Гиды. Обучение. Туры' },
    { id: 3, name: 'Турниры. Соревнования' },
  ];
  const [show, setShow] = useState(false);

  const navigeRoute = (link) => {
    navigate(`/${link}`);
  };

  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
  };
  console.log(`${process.env.REACT_APP_STATIC_URL}${profile?.avatar?.url}`);
  console.log(process.env.REACT_APP_STATIC_URL);
  return (
    <div className='h-[100vh]'>
      {!show && <Header />}

      <div>
        <DraggableModal show={show} onClose={handleClose}>
          <StyledAvatar handleClose={handleClose} profile={profile} />
        </DraggableModal>
      </div>
      <main>
        <div
          onClick={handleShow}
          className='  flex flex-col items-center '
          style={{ paddingTop: `${px(29)}` }}
        >
          {profile?.profileImage?.url ? (
            <img
              style={{
                width: px(40),
                height: px(40),
                borderRadius: px(40),
              }}
              src={`${process.env.REACT_APP_STATIC_URL}${profile?.profileImage?.url}`}
            />
          ) : (
            <Icon width={px(40)} height={px(40)} viewBox='0 0 40 40' type={'USERPHOTO'} />
          )}

          <h1 style={{ fontSize: `${px(32)}`, lineHeight: `${px(43)}` }}>{profile?.name}</h1>
          <h1 style={{ fontSize: `${px(20)}`, lineHeight: `${px(26)}` }}>{`ID: ${profile?.id}`}</h1>
        </div>

        <div
          style={{
            paddingTop: `${px(10)}`,
            paddingLeft: `${px(17)}`,
            paddingRight: `${px(13)}`,
            paddingBottom: px(35),
          }}
        >
          {MenuOptions?.map((item) => (
            <div
              className='flex flex-row items-center border-b-solid border-b-[1px] border-b-black'
              style={{
                paddingTop: `${px(19)}`,
                paddingBottom: `${px(25)}`,
              }}
              key={item.id}
              onClick={() => navigeRoute(item?.link)}
            >
              {item?.iconName && (
                <div
                  style={{
                    width: `${px(48)}`,
                  }}
                >
                  <Icon
                    width={px(item.width)}
                    height={px(item.height)}
                    viewBox={item.viewBox}
                    type={item.iconName}
                  />
                </div>
              )}
              <h1
                className='font-normal'
                style={{
                  fontSize: `${px(20)}`,
                  lineHeight: `${px(26)}`,
                }}
              >
                {item.name}
              </h1>
            </div>
          ))}
        </div>
        <Banner />
        <div
          className=' flex flex-col items-start'
          style={{ paddingLeft: `${px(15)}`, paddingRight: `${px(15)}` }}
        >
          <div
            className='w-full'
            style={{
              fontSize: `${px(32)}`,
              lineHeight: `${px(43)}`,
              paddingTop: `${px(22)}`,
            }}
          >
            Добавить кабинет
          </div>
          <p style={{ fontSize: `${px(15)}`, lineHeight: `${px(20)}` }}>
            Создавайте и управляйте. Делитесь своим опытом и зарабатывайте.
          </p>
        </div>
        <div
          style={{
            paddingBottom: px(16),
          }}
        >
          <div
            style={{
              paddingTop: ` ${px(10)}`,
              marginBottom: `${px(10)}`,
              paddingRight: `${px(15)}`,
              paddingLeft: `${px(15)}`,
            }}
          >
            <div className='border-solid border-black border-[2px] border-opacity-30'>
              {options?.map((item) => (
                <div
                  key={item.id}
                  className={`flex  
                flex-row items-center border-opacity-30 ${
                  item.id === 3 ? 'border-b-0' : 'border-b-solid border-black border-b-[2px]'
                }`}
                >
                  <h1
                    className='
                    font-normal '
                    style={{
                      fontSize: `${px(20)}`,
                      lineHeight: `${px(26)}`,
                      paddingTop: `${item.id == 1 ? px(17) : px(22)}`,
                      paddingBottom: px(22),
                      paddingLeft: `${px(18)}`,
                    }}
                  >
                    {item.name}
                  </h1>
                </div>
              ))}
            </div>
          </div>

          <Banner />
        </div>
        <Footer />
      </main>
    </div>
  );
};
