import { useDragControls } from 'framer-motion';
import { createContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { profileSelector } from '../selectors/profile';
import { getProfile } from '../actions/profile';

export const StateContext = createContext();

export const StateProvider = ({ children }) => {
  const dispatch =useDispatch();
  const profile = useSelector(profileSelector);
  console.log('profile', profile)
  const [selectedPreferences, setSelectedPreferences] = useState({
    country: 'Россия',
    currency: 'рубль',
    svgUrl: 'FLAGRUSSIAN',
    iconUrl: '/russia.png',
  });
  const [selectedOptions, setSelectedOptions] = useState([])
  const [showSearch, setShowSearch] = useState(false);
  const dragControls = useDragControls()
  const [selectedItem, setSelectedItem] = useState(null);
  const [resultsListItems, setResultsListItems] = useState([]);
  const [resultsListOpen, setResultsListOpen] = useState(false)
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    if(!profile?.id){
      dispatch(getProfile());
    }
  
  }, [profile?.id])

  useEffect(() => {
    if (profile?.id) {
      setIsAuth(true);
    }
  }, [profile?.id]);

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
        isAuth,
        profile
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export default StateProvider;
