import { Link } from 'react-router-dom';

import { Button } from '@/components';
import { px } from '@/constants/Px';

const ReservationFeatureList = () => {
  const blockStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    marginTop: px(29),
    marginBottom: px(70),
  };

  const blockTitleStyle = {
    fontSize: px(32),
    lineHeight: px(32),
    color: '#FFFFFF',
  };

  const blockTextStyle = {
    fontSize: px(15),
    lineHeight: px(20),
    color: '#FFFFFF',
    opacity: 0.5,
    marginBottom: px(11),
    marginTop: px(6),
  };

  const blockButtonStyle = {
    fontSize: px(20),
    lineHeight: px(20),
    height: px(40),
    padding: `0 ${px(15)}`,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <img
        style={{ width: px(266), marginTop: px(40) }}
        src={'/assets/reservation-feature-list/chatsImage.webp'}
        alt="chatsImage"
      />
      <div style={blockStyle}>
        <div style={blockTitleStyle}>Чат</div>
        <div style={blockTextStyle}>
          Общение в <br /> закрытом чате
        </div>
        <Button disabled type="button" style={blockButtonStyle}>
          Войти
        </Button>
      </div>
      <img src={'/assets/reservation-feature-list/diaryImage.webp'} alt="diaryImage" />
      <div style={blockStyle}>
        <div style={blockTitleStyle}>Дневник</div>
        <div style={blockTextStyle}>
          Заметки. Карты.
          <br /> Наблюдения
        </div>
        <Button disabled type="button" style={blockButtonStyle}>
          Открыть
        </Button>
      </div>
      <img
        src={'/assets/reservation-feature-list/statisticsImage.webp'}
        style={{ width: px(214), height: px(214) }}
        alt="statisticsImage"
      />
      <div style={{ ...blockStyle, marginBottom: px(40) }}>
        <div style={blockTitleStyle}>Статистика</div>
        <div style={blockTextStyle}>
          Аналитические данные.
          <br /> Опыт. Исследования
        </div>
        <Button disabled type="button" style={blockButtonStyle}>
          Изучить
        </Button>
      </div>
      <img src={'/assets/images/bs/glory.webp'} alt="hallOfFameImage" />
      <div style={{ ...blockStyle, marginTop: px(-7), marginBottom: px(60) }}>
        <div style={blockTitleStyle}> Зал Славы</div>
        <div style={blockTextStyle}>
          Рекорды. Лидеры. <br /> Статистика
        </div>
        <Button disabled type="button" style={blockButtonStyle}>
          Войти
        </Button>
      </div>
      <section style={{ marginBottom: px(61) }} className="home__ad home__ad--2">
        <div className="container">
          <Link to="/" target="_blank" className="pointer-events-none">
            <img src={'/assets/images/ads/7.webp'} className="home__ad-image" alt="home-ad-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ReservationFeatureList;
