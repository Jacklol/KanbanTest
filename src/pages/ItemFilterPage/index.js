import { useContext } from 'react';
import { SearchMenuItemFilter } from '../../components/search-menu-item-filter';
import { StateContext } from '../../components/state-provider';

export const ItemFilterPage = () => {
  const {  selectedItem, setSelectedItem, setResultsListItems, resultsListItems, setResultsListOpen} = useContext(StateContext);

  return (
    <div className="global-container">
      <main>
      <SearchMenuItemFilter
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}          
          setResultsListItems={setResultsListItems}
          resultsListItems={resultsListItems}
          setResultsListOpen={setResultsListOpen}
        />
      </main>
    </div>
  );
};
