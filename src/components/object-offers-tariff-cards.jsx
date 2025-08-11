import { px } from '../constants/Px';
import TariffCard from './tariff-card';

export const ObjectOffersTariffCards = ({ activeTariffIndex }) => (
  <div className="flex items-center justify-center" style={{ gap: px(10) }}>
    <TariffCard
      price="2500"
      time="06:00"
      endTime="19:00"
      typeTime="День"
      isSunActive
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      priceColor="#0A84FE"
      activeCard={activeTariffIndex === 1}
    />
    <TariffCard
      price="143500"
      time="06:00"
      endTime="19:00"
      typeTime="Сутки"
      isSunActive
      priceColor="#0A84FE"
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      activeCard={activeTariffIndex === 2}
    />
    <TariffCard
      price="18000"
      time="06:00"
      endTime="19:00"
      typeTime="Ночь"
      priceColor="#0A84FE"
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      activeCard={activeTariffIndex === 3}
    />
  </div>
);

export default ObjectOffersTariffCards;
