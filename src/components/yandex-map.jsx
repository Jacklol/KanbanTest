import React, { useState } from 'react';
import { ReturnButton } from './return-button';
import { YMaps, Map, Placemark } from 'react-yandex-maps';
import { Portal, Card } from '.';
import cardImage3 from '../assets/images/cards/3.png';

export const YandexMap = ({ className, setMapOpen, points, ...props }) => {
  const [activePortal, setActivePortal] = useState(false);
  return (
    <div className="map-container">
      <div className="return-button-fixed" onClick={() => setMapOpen(false)}>
        <ReturnButton />
      </div>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          height: '100vh',
        }}
      >
        <YMaps version={'2.1.79'}>
          <Map
            {...props}
            defaultState={{ center: [55.773733, 37.608771], zoom: 9 }}
            modules={['geoObject.addon.balloon', 'geoObject.addon.hint']}
            className={`w-full h-full ${className || ''}`}
          >
            <Placemark
              geometry={[55.847973, 37.692542]}
              options={{
                preset: 'islands#circleIcon',
                iconColor: 'green',
              }}
              properties={{
                iconContent: '2', // пару символов помещается
                hintContent: '<b> Я появляюсь при наведении на метку </b>',
                balloonContent: '<div id="driver-2" class="driver-card"></div>',
              }}
              onClick={() => {
                // ставим в очередь промисов, чтобы сработало после отрисовки балуна
                setTimeout(() => {
                  setActivePortal(true);
                }, 0);
              }}
            />
          </Map>
          {activePortal && (
            <Portal getHTMLElementId={'driver-2'}>
              {/* ставим свой компонент */}
              <Card
                title="Москоу Кантри Клаб"
                addressTitle="Московская область"
                address="Г. о. Красногорск, р. п. Нахабино"
                image={cardImage3}
                className="mb-10"
              />
            </Portal>
          )}
        </YMaps>
      </div>
    </div>
  );
};

export default YandexMap;
