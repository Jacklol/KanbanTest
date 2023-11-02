import { useState } from 'react';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { px } from '../constants/Px';

export const Avatar = () => {
  const data = [
     {
      id: 2,
      title: 'Выбрать',
      icon: 'GALLERY',
      iconWidth: '26.83',
      iconHeight: '23.51',
      viewBow: '0 0 26.827 23.512',
    },
    {
      id: 3,
      title: 'Удалить',
      icon: 'BIGBASKET',
      iconWidth: '20.5',
      iconHeight: '25.23',
      viewBow: '0 0 20.761 27.868',
    },
  ];
  const [isClick, setIsClick] = useState('');

  return (
    <div className='global-container z-50 '>
      <main>
        <div
          className='min-h-screen h-auto'
          style={{
            paddingTop: px(2),
          }}
        >
          <p
            className='text-center font-light'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Аватар
          </p>
          <div
            className='w-full border-solid border-black border-opacity-30 border-2  flex items-center justify-center'
            style={{
              marginTop: px(12),
              marginBottom: px(10),
              height: px(224),
            }}
          >
            <Icon type={TypesIcon.USERPHOTO} viewBox='0 0 40 40' width={px(204)} height={px(204)} />
          </div>
          <div
            style={{
              paddingRight: px(15),
              paddingLeft: px(15),
            }}
          >
            <div
              className='flex flex-row justify-center items-center'
              style={{
                gap: px(28),
              }}
            >
              <Icon type={TypesIcon.ARROWLEFT} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
              <Icon
                type={TypesIcon.ARROWRIGHT}
                viewBox='0 0 21 14'
                width={px(21)}
                height={px(14)}
              />
            </div>
            <div
              className=' flex flex-row justify-between items-center'
              style={{
                marginTop: px(14),
              }}
            >
              {data.map((item) => (
                <button
                  className='flex flex-column justify-center items-center'
                  onClick={() => setIsClick(item.id)}
                >
                  <Icon
                    fill={item.id == isClick ? '#39CA1C' : 'black'}
                    type={TypesIcon[item.icon]}
                    viewBox={item.viewBow}
                    width={px(item.iconWidth)}
                    height={px(item.iconHeight)}
                  />
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(15),
                      paddingTop: px(2),
                    }}
                    className={`font-normal ${ item.id ==isClick? 'text-[#39CA1C]' : 'text-[black]'}`}
                  >
                    {item.title}
                  </p>
                </button>
              ))}
            </div>
            <button
              className='w-full text-white bg-[#0A84FE]'
              style={{
                marginTop: px(10),
                fontSize: px(20),
                lineHeight: px(26),
                height: px(60),
              }}
            >
              Ok
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
