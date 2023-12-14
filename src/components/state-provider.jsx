import { useDragControls } from 'framer-motion';
import { createContext, useState } from 'react';

export const StateContext = createContext();

export const StateProvider = ({ children }) => {




  const [selectedPreferences, setSelectedPreferences] = useState({
    country: 'Россия',
    currency: 'рубль',
    svgUrl: 'FLAGRUSSIAN',
    iconUrl: '/russia.png',
  });
  const [selectedOptions, setSelectedOptions] = useState([])
  const [selectedOptionsTitle,setSelectedOptionsTitle] = useState([])
  const [showSearch, setShowSearch] = useState(false);
  const dragControls = useDragControls()
  const [selectedItem, setSelectedItem] = useState(null);
  const [resultsListItems, setResultsListItems] = useState([]);
  const [resultsListOpen, setResultsListOpen] = useState(false)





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
        dragControls,
        setSelectedOptions,
        selectedOptions,
        selectedOptionsTitle,
        setSelectedOptionsTitle

   
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export default StateProvider;
