import QRCode from 'react-qr-code';
import { Main } from '../../components';
import { LoyaltyCard } from '../../components/loyalty-card';
import { px } from '../../constants/Px';

export const ClubCardsPage = () => {
  const clubCards = [
    {
      name: 'ДЖОННИ КОЛЬТ',
      location: 'Франция, Марсель',
      id: '7579086',
      type: 'Classic',
      startDate: `06:30 26 МАР 2021`,
      endDate: `06:30 26 МАР 2024`,
      cardNumber: '000000000100',
    },
    {
      name: 'ДЖОННИ КОЛЬТ',
      location: 'Франция, Марсель',
      id: '7579086',
      type: 'Classic',
      startDate: `06:30 26 МАР 2022`,
      endDate: `06:30 26 МАР 2024`,
      cardNumber: '000000000101',
    },
    {
      name: 'ДЖОННИ КОЛЬТ',
      location: 'Франция, Марсель',
      id: '7579086',
      type: 'Classic',
      startDate: `06:30 26 МАР 2022`,
      endDate: `06:30 26 МАР 2023`,
      cardNumber: '000000000134',
    },
  ];
  return (
    <Main>
      <div 
      className='flex justify-center items-center'>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            width: px(126),
          }}
          className='font-light'
        >
          Карты клубные
        </p>
      </div>
      <p
        className='font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingBottom: px(16),
        }}
      >
        Виртуальные карты лояльности для постоянных гостей.
      </p>

      <div
        style={{
          gap: px(10),
        }}
        className='flex flex-col'
      >
        {clubCards.map((item, index) => (
          <LoyaltyCard
            key={index}
            name={item.name}
            location={item.location}
            id={item.id}
            type={item.type}
            startDate={item.startDate}
            endDate={item.endDate}
            cardNumber={item.cardNumber}
          />
        ))}
      </div>
    </Main>
  );
};
