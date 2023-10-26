import { HomeAddPopup } from '../../components/home-add-popup';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export const FilterPage = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
