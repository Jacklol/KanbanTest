import React from 'react';

import chat from '../../../../assets/images/bs/chat.png';
import cover from '../../../../assets/images/bs/cover.png';
import diary from '../../../../assets/images/bs/diary.png';
import glory from '../../../../assets/images/bs/glory.png';
import stats from '../../../../assets/images/bs/stats.png';
import { px } from '../../../../constants/Px';
import { Button } from '../../../shared';

const OPPORTUNITY_ITEMS = [
  {
    id: 1,
    title: 'Чат',
    firstLine: 'Общение в',
    secondLine: 'закрытом чате',
    image: chat,
    marginBottom: 70,
    marginTop: 30,
    button: {
      title: 'Войти',
      // TODO: enable after adding button functionality
      disabled: true,
    },
  },
  {
    id: 2,
    title: 'Дневник',
    firstLine: 'Заметки. Карты.',
    secondLine: 'Наблюдения',
    image: diary,
    marginBottom: 70,
    marginTop: 30,
    button: {
      title: 'Открыть',
      // TODO: enable after adding button functionality
      disabled: true,
    },
  },
  {
    id: 3,
    title: 'Статистика',
    firstLine: 'Аналитические данные.',
    secondLine: 'Опыт. Исследования',
    image: stats,
    marginBottom: 41,
    marginTop: 30,
    button: {
      title: 'Изучить',
      // TODO: enable after adding button functionality
      disabled: true,
    },
  },
  {
    id: 4,
    title: 'Зал Славы',
    firstLine: 'Рекорды. Лидеры.',
    secondLine: 'Статистика',
    image: glory,
    marginBottom: 60,
    marginTop: -5,
    button: {
      title: 'Войти',
      // TODO: enable after adding button functionality
      disabled: true,
    },
  },
];

export const OpportunityFeed = () => (
  <div className="relative" style={{ paddingBottom: px(60), paddingTop: px(40) }}>
    <img
      src={cover}
      alt="cover"
      style={{
        position: 'absolute',
        top: px(0),
        minHeight: `calc(100% - ${px(60)})`,
        width: px(320),
        bottom: 0,
        objectFit: 'cover',
      }}
    />
    <div className="relative" style={{ zIndex: 5 }}>
      {OPPORTUNITY_ITEMS.map(item => (
        <div key={item.id} style={{ marginBottom: px(item.marginBottom) }}>
          <img src={item.image} alt={item.title} style={{ margin: '0 auto' }} />
          <div className="text-center text-white" style={{ marginTop: px(item.marginTop) }}>
            <p style={{ fontSize: px(32), lineHeight: px(32) }}>{item.title}</p>
            <p className="font-normal opacity-50" style={{ fontSize: px(15), lineHeight: px(20) }}>
              {item.firstLine}
            </p>
            <p
              className="font-normal opacity-50"
              style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(10) }}
            >
              {item.secondLine}
            </p>
            <div className="flex w-full justify-center">
              <Button height={40} disabled={item?.button?.disabled}>
                {item.button.title}
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default OpportunityFeed;
