import { HomeAddPopup } from '../../components/home-add-popup';

export const FilterPage = () => {

  return (
    <div className="global-container">
      <main>
      <HomeAddPopup  search>
          <p>
            Выберите раздел с   фильтрами или ищите по названиям, региону, стране
          </p>
        </HomeAddPopup>
      </main>
    </div>
  );
};
