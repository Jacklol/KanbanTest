import { Main, RoundedButton, AdminManager } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import user from '../../assets/images/jonnyDeph.jpg';
import { accountControlPageIcons as icons } from '../../constants/Component';
import { useState } from 'react';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';

export const AccountControl = () => {
  const [showAdmins, setShowAdmins] = useState(false);
  const navigate = useNavigate();

  const handleShowAdmins = () => {
    setShowAdmins(!showAdmins);
  };

  const addAdmin = () => {
    navigate('/add-administrator');
  };

  return (
    <Main title='Управление кабинетом' light lineHeight={32}>
      <p
        className='font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingRight: px(41),
        }}
      >
        Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...<u>далее</u>
      </p>
      <p
        className='text-[#0a84fe] font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingTop: px(13),
          paddingBottom: px(33),
        }}
      >
        Пригласить для общего управления
      </p>
      <div
        className='flex flex-row'
        style={{
          paddingBottom: px(10),
          gap: px(10),
        }}
      >
        <img
          className='rounded-[50%]'
          src={user}
          alt='user'
          style={{
            height: px(60),
            width: px(60),
          }}
        />
        <div>
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Григорий Отрепьев
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: 75847575
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            Управляющий
          </p>
        </div>
      </div>
      <div
        className='flex flex-row '
        style={{
          gap: px(10),
          marginBottom: px(28),
        }}
      >
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
            backgroundColor: `${showAdmins ? '#39CA1C' : 'white'}`,
          }}
          onClick={handleShowAdmins}
        >
          <Icon
            fill={`${showAdmins ? 'white' : 'black'}`}
            type={icons[2].type}
            width={px(icons[2].width)}
            height={px(icons[2].height)}
            viewBox={icons[2].viewBox}
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
          onClick={addAdmin}
        >
          <div className=' w-full relative   '>
            <div
              className=' absolute flex justify-center items-center'
              style={{
                top: 0,
                bottom: 0,
                left: px(12),
              }}
            >
              <Icon
                type={icons[1].type}
                width={px(icons[1].width)}
                height={px(icons[1].height)}
                viewBox={icons[1].viewBox}
              />
            </div>
            <div
              className=' absolute flex justify-center items-center '
              style={{
                top: 0,
                bottom: 0,
                right: px(12),
              }}
            >
              <Icon
                type={icons[0].type}
                width={px(icons[0].width)}
                height={px(icons[0].height)}
                viewBox={icons[0].viewBox}
              />
            </div>
          </div>
        </RoundedButton>
      </div>
      {showAdmins && (
        <>
          <div className='flex items-center gap-[22px] mb-[21px]'>
            <div>
              <Icon
                type={TypesIcon.ADMINLIST}
                width={px(26.1)}
                height={px(34.8)}
                viewBox='0 0 26.1 34.8'
              />
            </div>
            <p className='text-[20px] leading-[26px] font-normal'>Администраторы</p>
          </div>
          {[{ name: 'Петя Васечкин' }, { name: 'Вася Петров' }].map((item, index, array) => (
            <AdminManager
              key={item.name}
              className={index === array.length - 1 ? 'mb-[22px]' : 'mb-[33.5px] pb-[45.5px]'}
              style={{
                borderBottom: index === array.length - 1 ? 'none' : '1px solid rgba(0, 0, 0, 0.3)',
              }}
            />
          ))}
        </>
      )}
    </Main>
  );
};
