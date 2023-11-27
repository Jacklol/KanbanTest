import { Main } from '../../components';
import { LoyaltyCard } from '../../components/loyalty-card';
import { clubCards } from '../../constants/Component';
import { px } from '../../constants/Px';

export const ClubCardsPage = () => {
  return (
    <Main>
      <div className='flex justify-center items-center'>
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
