import { useContext, useEffect, useState } from 'react';

import { Icon } from '@/new-architecture/shared';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Modal } from './portals';
import { SearchMenuItemPreferencesOption } from './search-menu-item-preferences-option';
import { Select } from './select';
import { StateContext } from './state-provider';
export const SearchMenuItemPreferencesSelect = ({
  title,
  value,
  ARROW_DOWN,
  options,
  onSelect,
  selectedCountry,
  selectedRegion,
  selectedLanguage,
  selectedCurrency,
  disabled,
}) => {
  const { dragControls } = useContext(StateContext);
  const [isOpen, setIsOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [selectedOption, setSelectedOption] = useState();
  useEffect(() => {
    if (options.length > 2) {
      setShowScroll(true);
    } else {
      setShowScroll(false);
    }
  }, [options]);

  return (
    <>
      <Select
        className="search-menu-item-preferences-select"
        onClick={() => {
          if (!disabled) setIsOpen(!isOpen);
        }}
      >
        <div className="search-menu-item-preferences-select-container">
          {title && <p>{title}</p>}
          {selectedCountry ? (
            <h3>{selectedCountry}</h3>
          ) : selectedRegion ? (
            <h3>{selectedRegion}</h3>
          ) : selectedLanguage ? (
            <h3>{selectedLanguage}</h3>
          ) : (
            <h3>{selectedCurrency}</h3>
          )}
          {ARROW_DOWN && (
            <div className={`arrow-down ${isOpen ? 'open' : ''}`}>
              <Icon type={TypesIcon.ARROW_DOWN} width={px(8)} height={px(6)} viewBox={'0 0 8 6'} />
            </div>
          )}
        </div>
      </Select>
      <Modal
        isOpen={isOpen}
        onClose={() => {
          if (!disabled) setIsOpen(false);
        }}
      >
        <div style={{ position: 'fixed', width: '100%' }} className="opened-options">
          <div
            className="start "
            onPointerDown={e => {
              dragControls.start(e);
            }}
          >
            <div className=" search-menu-item-preferences-select-container">
              {title && <p>{title}</p>}
              {selectedCountry ? (
                <h3>{selectedCountry}</h3>
              ) : selectedRegion ? (
                <h3>{selectedRegion}</h3>
              ) : selectedLanguage ? (
                <h3>{selectedLanguage}</h3>
              ) : (
                <h3>{selectedCurrency}</h3>
              )}
            </div>
          </div>

          <div
            style={{ paddingBottom: px(94) }}
            className="search-menu-item-preferences-options-overflow"
          >
            {options.map((option, index) => (
              <SearchMenuItemPreferencesOption
                key={index}
                option={option}
                setSelectedOption={setSelectedOption}
                onSelect={() => {
                  onSelect(option);
                  setSelectedOption(option);
                  setIsOpen(false);
                }}
              />
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};
