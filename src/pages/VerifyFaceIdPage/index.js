import { Icon } from '@/components/Icon';
import { TypesIcon } from '@/types/TypesIcon';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { signUp, verify } from '../../actions/auth';
import { px } from '../../constants/Px';
import { Switch } from '../../components';

export const VerifyFaceIdPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const [toggle, setToggle] = useState(false);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const handleReg = async () => {
    try {
      const { payload } = await dispatch(signUp({ phone, name }));
      payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);
    } catch (error) {}
  };

  const handleNavigate = (value) => {
    navigate(`/${value}`);
  };

  const handleNavigateBack = () => {
    navigate(-1);
  };

  const arrayLinks = [
    {
      id: 1,
      title: 'Логин (номер телефона)',
      iconType: 'KEY',
      width: px(28.492),
      height: px(28.492),
      viewBox: '0 0 28.492 28.492',
      navigatePatch: '/sms',
    },
    {
      id: 2,
      title: 'Изменить код доступа',
      iconType: 'CHANGEKEY',
      width: px(31.658),
      height: px(29.215),
      viewBox: '0 0 31.658 29.215',
      navigatePatch: '/sms',
    },
    {
      id: 3,
      title: 'Удалить код доступа',
      iconType: 'BIGBASKET',
      width: px(20.761),
      height: px(27.868),
      viewBox: '0 0 20.761 27.868',
      navigatePatch: '/sms',
    },
    {
      id: 4,
      title: 'История авторизаций',
      iconType: 'CLOCK',
      width: px(29.504),
      height: px(25.816),
      viewBox: '0 0 29.504 25.816',
      navigatePatch: '/sms',
    },
  ];

  return (
    <div className='global-container'>
      <main>
        <div className='min-h-screen h-auto'>
          <div className='search-menu-item-filter-close' onClick={handleNavigateBack}>
            <Icon
              type={TypesIcon.COLORBACK}
              viewBox='0 0 11.6 19.76'
              width={px(11.6)}
              height={px(17)}
            />
          </div>

          <div
            style={{
              padding: `${px(20)} ${px(16)} ${px(18)} ${px(15)}`,
            }}
          >
            <p
              style={{
                fontSize: px(32),
                lineHeight: px(32),
              }}
              className=' text-[#000000]  font-light'
            >
              Вход и Надежность
            </p>

            <div
              style={{
                marginTop: px(15),
                marginBottom: px(23),
                gap: px(21),
              }}
              className='flex  items-center'
            >
              <div
                style={{
                  width: px(218),
                }}
                className='flex flex-col'
              >
                <p
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                >
                  Использовать Touch ID
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                  className='opacity-80'
                >
                  Для входа и подтверждения операций
                </p>
              </div>
              <div>
                <Switch toggle={toggle} setToggle={setToggle} />
              </div>
            </div>

            <div
              style={{
                gap: px(41),
              }}
              className='flex flex-col'
            >
              {arrayLinks.map((item) => (
                <div key={item.id} className='flex items-center'>
                  <div
                    style={{
                      width: px(48),
                    }}
                    onClick={() => {
                      handleNavigate(item.navigatePatch);
                    }}
                  >
                    <Icon
                      type={item.iconType}
                      viewBox={item.viewBox}
                      width={item.width}
                      height={item.height}
                    />
                  </div>
                  <p>{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
