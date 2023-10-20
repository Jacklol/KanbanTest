import { useContext } from 'react';
import { HomeAddPopup } from '../../components/home-add-popup';

export const FilterPage = () => {

  return (
    <div className="global-container">
      <main>
      <HomeAddPopup  search>
          <p>
            Выберите раздел с<br />
            фильтрами или ищите
            <br />
            по названиям, региону,…
          </p>
        </HomeAddPopup>
      </main>
    </div>
  );
};
