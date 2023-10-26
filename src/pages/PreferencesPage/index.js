import { SearchMenuItemPreferences } from '../../components';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';


export const PreferencesPage = () => {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="global-container">
      <main>
        <SearchMenuItemPreferences />
      </main>
    </div>
  );
};
