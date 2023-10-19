import { createContext, useState } from 'react';

export const StateContext = createContext();

export const StateProvider = ({ children }) => {

    const [selectedPreferences, setSelectedPreferences] = useState({
        country: "Россия",
        currency: "рубль",
        svgUrl:'FLAGRUSSIAN',
        iconUrl: "/russia.png",
    })
    const [showSearch, setShowSearch] = useState(false);

  return (
    <StateContext.Provider value={{ selectedPreferences, setSelectedPreferences, setShowSearch, showSearch }}>
      {children}
    </StateContext.Provider>
  );
}

export default StateProvider;