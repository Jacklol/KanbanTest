import { createContext, useState } from 'react';

export const StateContext = createContext();

export const StateProvider = ({ children }) => {
  const [selectedPreferences, setSelectedPreferences] = useState({
    country: 'Россия',
    currency: 'рубль',
    svgUrl: 'FLAGRUSSIAN',
    iconUrl: '/russia.png',
  });
  const [showSearch, setShowSearch] = useState(false);

  const [selectedItem, setSelectedItem] = useState(null);
  const [resultsListItems, setResultsListItems] = useState([]);
  const [resultsListOpen, setResultsListOpen] = useState(false)
  console.log('selectedItem222', selectedItem)
  return (
    <StateContext.Provider
      value={{
        selectedPreferences,
        setSelectedPreferences,
        setShowSearch,
        showSearch,
        selectedItem,
        setSelectedItem,
        resultsListItems,
        setResultsListItems,
        resultsListOpen,
        setResultsListOpen,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export default StateProvider;
