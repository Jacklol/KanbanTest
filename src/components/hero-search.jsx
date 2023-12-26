import React from 'react';

import SearchSvg from '../assets/svgs/search';
import { Input } from './input';

export const HeroSearch = ({ setShowSearch }) => {
  const handleClick = () => {
    setShowSearch(true);
  };

  return (
    <div className="hero_search" onClick={handleClick} onKeyDown={handleClick}>
      <SearchSvg />
      <Input placeholder="Предпочтения" readOnly />
    </div>
  );
};

export default HeroSearch;
