import { RoundedButton } from '../components';
import { px } from '../constants/Px';
import { Icon } from '../components/Icon';
import user from '../assets/images/jonnyDeph.jpg';
import { TypesIcon } from '../types/TypesIcon';
import Switch from '../components/switch';
import { useState } from 'react';

export const AdminManager = ({ className, style }) => {
  const [toggle, setToggle] = useState(false);
  const [control, setControl] = useState(false);

  const handleControl = () => {
    setControl(!control);
  }

  return (
    <div className={className} style={style}>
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
          onClick={handleControl}
          style={{
            height: px(60),
            width: px(60),
            backgroundColor: `${control ? '#39CA1C' : 'white'}`,
          }}
        >
          <Icon
            type={TypesIcon.ADMINCONTROL}
            width={px(28.47)}
            height={px(28.47)}
            viewBox='0 0 28.47 28.47'
            fill={`${control ? 'white' : '#0a84fe'}`}
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
        >
          <Icon type={TypesIcon.UNLOCK} width={px(21)} height={px(28)} viewBox='0 0 21 28' />
        </RoundedButton>
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
        >
          <Icon type={TypesIcon.TRASH} width={px(20.5)} height={px(25.2)} viewBox='0 0 20.5 25.2' />
        </RoundedButton>
      </div>
      {control && (
        <div>
          <p className='text-[20px] leading-[26px] font-normal pl-[48px]'>Доступ к управлению</p>
          <p className='text-[15px] leading-[20px] font-normal pl-[49px] mb-[24px]'>
            Делегирование полномочий
          </p>
          <div className='flex gap-[17px] items-center'>
            <div>
              <p className='text-[20px] leading-[26px] font-normal'>Все кабинеты</p>
              <p className='text-[15px] leading-[20px] font-normal'>Вносить изменения, управлять</p>
            </div>
            <div>
              <Switch toggle={toggle} setToggle={setToggle} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
