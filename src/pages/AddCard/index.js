import { Checkbox, Main } from '../../components';
import { px } from '../../constants/Px';
import React, { useState } from 'react';
import StyledInput from '../../components/styled-input';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';

export const AddCard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const options = [
    { id: 1, title: 'Номер карты', placeholder: 'XXXX XXXX XXXX XXXX', valueTitle: 'cardNumber' },
    {
      id: 2,
      title: 'Имя владельца как на карте',
      placeholder: 'Марина Мнишек',
      valueTitle: 'cardsOwnerName',
    },
    { id: 3, title: 'Дата окончания действия', placeholder: 'XX/XX', valueTitle: 'dataOfEnd' },
    { id: 4, title: 'Код безопасности в CVC', placeholder: 'XXX', valueTitle: 'safeCode' },
  ];
  const [card, setCard] = useState({
    cardNumber: '',
    cardsOwnerName: '',
    dataOfEnd: '',
    safeCode: '',
  });

  const addCard = (e, key) => {
    setCard((prevCard) => ({
      ...prevCard,
      [key]: e.target.value,
    }));
  };

  return (
    <Main title={`${isOpen?'Добавить карту':'Кредитные карты'}`}>
      <div
        style={{
          paddingTop: px(18),
        }}
      >
        {!isOpen ? (
          <>
            <div
              className=' flex flex-row justify-between'
              style={{
                height: px(70),
              }}
            >
              <div className='flex flex-row items-center'>
                <Icon
                  type={TypesIcon.MIR}
                  viewBox='0 0 38 17'
                  width={px(38)}
                  height={px(17)}
                ></Icon>
                <div
                  style={{
                    paddingLeft: px(10),
                  }}
                >
                  <p
                    className='text-black opacity-50'
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                  >
                    Мир *8299
                  </p>
                  <p>12/23</p>
                </div>
              </div>
              <Checkbox selectCard />
            </div>
            <div
              className={`border-b-[1px] border-t-[1px] flex flex-row items-center border-solid  border-black border-opacity-30`}
              style={{
                height: px(70),
              }}
            >
              <div
                className=' font-[100] flex justify-center items-center text-lg rounded-[50%] border-solid border-[1px] border-black border-opacity-30'
                onClick={() => setIsOpen(!isOpen)}
                style={{
                  height: px(31),
                  width: px(31),
                  fontSize: px(40),
                  lineHeight: px(48),
                }}
              >
                +
              </div>
              <p
                className='font-normal'
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingLeft: px(21),
                }}
              >
                Добавить карту
              </p>
            </div>
          </>
        ) : (
          <div
            style={{
              marginBottom: px(10),
            }}
          >
            <StyledInput
              onChange={(e) => addCard(e, options[0].valueTitle)}
              value={card.cardNumber}
              title={options[0].title}
              placeholder={options[0].placeholder}
            />
          </div>
        )}
      </div>

      {isOpen &&
        options.map(
          (item) =>
            item.id != 1 && (
              <div
                style={{
                  marginBottom: px(10),
                }}
              >
                <StyledInput
                  onChange={(e) => addCard(e, item.valueTitle)}
                  value={card[item.valueTitle]}
                  title={item.title}
                  placeholder={item.placeholder}
                />
              </div>
            ),
        )}
      {isOpen && (
        <button
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            height: px(60),
          }}
          className='w-full bg-[#0A84FE] text-white font-normal'
          onClick={() => setIsOpen(!isOpen)}
        >
          Добавить карту
        </button>
      )}
    </Main>
  );
};
