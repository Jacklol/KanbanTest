import { YandexMap } from '@components/yandex-map';

export const MapPage = () => {

  return (
    <div className="global-container">
      <main>
        <YandexMap isMapOpen={true} />
      </main>
    </div>
  );
};
