/* eslint-disable react/jsx-no-useless-fragment */
import React from 'react';
import { useNavigate } from 'react-router';

import { px } from '../constants/Px';
import { Icon } from './Icon';

export const SearchMenuItem = ({
  svg,
  title,
  strong,
  isCountry,
  handleMenuItemClick,
  index,
  selectedPreferences,
  selectedItem,
}) => {
  const navigate = useNavigate();
  const handleSearchMenuItemClick = () => {
    if (isCountry) {
      navigate('/preferences');
    } else if (handleMenuItemClick) {
      handleMenuItemClick(index);
      navigate('/item-filter', { state: { selectedItem } });
    }
  };

  console.log('selectedPreferences.svgUrl', selectedPreferences);
  console.log('selectedPreferences', selectedPreferences);

  return (
    <div aria-hidden className="search-menu-item" onClick={handleSearchMenuItemClick}>
      {title ? (
        <img src={`${import.meta.env.VITE_REACT_APP_SITE_URL}${svg}`} alt="icon" />
      ) : (
        <>
          {selectedPreferences.svgUrl ? (
            <Icon
              viewBox="0 0 22 14.66"
              width={px(22)}
              height={px(14.66)}
              type={selectedPreferences.svgUrl}
            />
          ) : (
            <img src={`${selectedPreferences.iconUrl}`} alt="icon" />
          )}
        </>
      )}
      <h3 className={`search-menu-item-title ${strong ? 'strong' : ''}`}>
        {title ? `${title}` : `${selectedPreferences.country} / ${selectedPreferences.currency}`}
      </h3>
    </div>
  );
};

export default SearchMenuItem;
