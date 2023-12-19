import { useDragControls } from 'framer-motion';
import { createContext, useState } from 'react';
import { getFormatDateDayMonthYear } from '../constants/Function';

export const StateContext = createContext();

export const StateProvider = ({ children }) => {
  const [selectedPreferences, setSelectedPreferences] = useState({
    country: 'Россия',
    currency: 'рубль',
    svgUrl: 'FLAGRUSSIAN',
    iconUrl: '/russia.png',
  });
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [selectedOptionsTitle, setSelectedOptionsTitle] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const dragControls = useDragControls();
  const [selectedItem, setSelectedItem] = useState(null);
  const [resultsListItems, setResultsListItems] = useState([]);
  const [resultsListOpen, setResultsListOpen] = useState(false);
  const [bookingCopyPeriod, setBookingCopyPeriod] = useState({
    booking: getFormatDateDayMonthYear(),
  });
  const [statisticCopyPeriod, setStatisticCopyPeriod] = useState({
    statistic: getFormatDateDayMonthYear(),
  });
  const [supposeCopyPeriod, setSupposeCopyPeriod] = useState({
    statistic: getFormatDateDayMonthYear(),
  });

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
        setSelectedOptionsTitle,
        bookingCopyPeriod,
        setBookingCopyPeriod,
        statisticCopyPeriod,
        setStatisticCopyPeriod,
        supposeCopyPeriod,
        setSupposeCopyPeriod,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export default StateProvider;
