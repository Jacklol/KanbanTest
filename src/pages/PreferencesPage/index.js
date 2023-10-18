import { YandexMap } from "@components/yandex-map";
import { useLocation } from "react-router";


export const PreferencesPage = () => {
  const location = useLocation();
  const { name, age } = location.state;
  return (
    <div className='global-container'>
  <main>
      <YandexMap isMapOpen={true}/>
  </main>
    </div>
  );
};
