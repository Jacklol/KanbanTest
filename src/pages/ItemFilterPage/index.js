import { useContext, useEffect } from 'react';
import { SearchMenuItemFilter } from '../../components/search-menu-item-filter';
import { StateContext } from '../../components/state-provider';
import { useLocation } from 'react-router-dom';
import { enableBodyScroll } from 'body-scroll-lock';

export const ItemFilterPage = () => {
  const {   setSelectedItem, setResultsListItems, resultsListItems, setResultsListOpen} = useContext(StateContext);
  const { pathname, state } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    enableBodyScroll(document.querySelector('body'))
  }, [])
  
  return (
    <div className='global-container'>
      <main>
      <SearchMenuItemFilter
          selectedItem={state?.selectedItem}
          setSelectedItem={setSelectedItem}          
          setResultsListItems={setResultsListItems}
          resultsListItems={resultsListItems}
          setResultsListOpen={setResultsListOpen}
        />
      </main>
    </div>
  );
};
