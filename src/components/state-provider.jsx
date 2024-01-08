import { useDragControls } from 'framer-motion';
import { createContext, useContext, useRef, useState } from 'react';

export const StateContext = createContext();

export const StateProvider = ({ children }) => {
  const [selectedPreferences, setSelectedPreferences] = useState({
    country: 'Россия',
    currency: 'рубль',
    svgUrl: 'FLAGRUSSIAN',
    iconUrl: '/russia.png',
  });
  const [selectedOptionsObjectFilters, setSelectedOptionsObjectFilters] = useState({1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [''],
    8: [],
    9: [],
    10:[],
    11:[],
    12:[],
  });

  const { saveFilterRest, setSaveFilterRest } = useState(false)

  const { isShowAllFiltersFilterRest, setIsShowAllFiltersFilterRest } = useState(0);
  const { scrollRefFilterRest } = useRef(null);




  const [save,setSave]=useState(false)
  const [selectedOptions, setSelectedOptions] = useState([]);
  const scrollRef = useRef(null);
  const [oneSelectedOption,setOneSelectedOption]= useState({
    1:[],
    5:[],
    7:[],
  })
  const [filterRadiobutton, setFilterRadiobutton] = useState([])
  const [isShowAllFilters, setIsShowAllFilters] = useState(0);
  const [selectedOptionsTitle, setSelectedOptionsTitle] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const dragControls = useDragControls();
  const [selectedItem, setSelectedItem] = useState(null);
  const [resultsListItems, setResultsListItems] = useState([]);
  const [resultsListOpen, setResultsListOpen] = useState(false);
  const [bookingCopyPeriod, setBookingCopyPeriod] = useState({
    distribution: 'Каждые 12 часов',
  });
  const [statisticCopyPeriod, setStatisticCopyPeriod] = useState({
    distribution: 'Каждые 12 часов',
  });
  const [suggestionCopyPeriod, setSuggestionCopyPeriod] = useState({
    distribution: 'Каждые 12 часов',
  });
  const [show, setShow] = useState(false);
  const handleShow = () => {
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
  };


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
        suggestionCopyPeriod,
        setSuggestionCopyPeriod,
        handleShow,
        show,
        handleClose,
        selectedOptionsObjectFilters,
        setSelectedOptionsObjectFilters,
        oneSelectedOption,setOneSelectedOption,
        save,setSave,
        isShowAllFilters, setIsShowAllFilters,
        scrollRef,
        filterRadiobutton, setFilterRadiobutton,
        saveFilterRest, setSaveFilterRest,
        isShowAllFiltersFilterRest, setIsShowAllFiltersFilterRest,
        scrollRefFilterRest


      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export default StateProvider;
