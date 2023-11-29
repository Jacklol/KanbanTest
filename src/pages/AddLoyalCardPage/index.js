import { FooterSlider, Main } from '../../components';
import FooterDropdown from '../../components/footer-dropdown';
import React from 'react';
import { px } from '../../constants/Px';
import LoyalCard from '../../components/loyal-card';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
import { cardTypesPageCardData, cardTypesPageLabels } from '../../constants/Component';
import SettingProfileBlackArrowSquare from '../../components/setting-profile-black-arrow-square';

export const AddLoyalCardPage = () => {

  const navigate = useNavigate();
  const handleNavigateBack = () => {
    navigate(-1);
  };

  return (
    <div className='global-container '>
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
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className='font-light text-center'
        >
          Создать карту
        </p>

        <p
          className='font-normal text-center'
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Создавайте сколько угодно карт с <br/> разными номиналами и условиями.
        </p>

        <div className='shadow-md'  style={{
          height:px(360),
          marginTop:px(16),
          borderRadius:px(10),
        }}>
          <div className=' flex flex-column border-[#707070] border-solid border-[1px]  ' style={{
            padding: `${px(0)} ${px(20)} ${px(10)} ${px(20)}`,
            borderRadius:px(10),
          }}>
            <div className='flex self-end font-normal text-[#fa0202]' style={{
fontSize:px(32),
              lineHeight:px(43),
              marginRight:px(-8),
              paddingBottom:px(44)
            }}>10%</div>

            <div className='flex flex-row items-center justify-between' style={{
              height:px(28),
              paddingLeft:px(15),
              paddingRight:px(15),
            }}><div
              className=' font-[100] flex justify-center items-center text-lg rounded-[50%] border-solid border-[1px] border-black border-opacity-30'
              style={{
                height: px(31),
                width: px(31),
                fontSize: px(40),
                lineHeight: px(48),
              }}
            >
              +
            </div>
              <div > <SettingProfileBlackArrowSquare noSearch/></div>

              <div
                className=' font-[100] flex justify-center items-center text-lg rounded-[50%] border-solid border-[1px] border-black border-opacity-30'
                style={{
                  height: px(31),
                  width: px(31),
                  fontSize: px(40),
                  lineHeight: px(48),
                }}
              >
                -
              </div>

            </div>

            <div style={{
              paddingTop:px(19)
            }} className='flex flex-row justify-between items-start'><div className='flex flex-column justify-start' style={{
              gap:px(5)
            }}><p className='font-light' style={{
              fontSize:px(20),
              lineHeight:px(26)
            }}>ИМЯ ВЛАДЕЛЬЦА</p><p className='font-light' style={{
              fontSize:px(20),
              lineHeight:px(26)
            }}>00/00</p></div><p className='font-light flex self-end' style={{
              fontSize:px(20),
              lineHeight:px(26)
            }}>Classic</p></div>

          </div>

        </div>


        <div
          className=' footer__dropdowns '
          style={{
            background: 'white',
          }}
        >
          {cardTypesPageLabels.map((item) => (
            <FooterDropdown
              label={item.label}
              color={'#000'}
              value={item.value}
              options={item.option}
              optionsColorBlack
              labelFontSize={item.labelFontSize || 15}
              labelLineHeight={item.labelLineHeight || 20}
              fill={'black'}
              paddingTop={item.paddingTop || 24}
              paddingBottom={item.paddingBottom || 26}
              borderBottom={true}
              borderTop={false}
              fontSize={15}
              lineHeight={20}
            />
          ))}
        </div>
        <p
          className='text-[#0a84fe] text-center font-normal'
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingTop: px(20),
            paddingBottom: px(24),
          }}
        >
          Редактировать карту
        </p>
      </main>
    </div>
  );
};
