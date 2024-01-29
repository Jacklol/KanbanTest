import { debounce } from 'lodash';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { locationEvent } from '../actions/event';
import { px } from '../constants/Px';
import usePosition from '../hooks/usePosition';
import { cardsSelector } from '../selectors/event';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { HeaderColorBack } from './header-colorback';
import { Icon } from './Icon';
import { RangeSlider } from './range-slider';
import { RoundedButton } from './rounded-button';
import { SearchMenuFilterBlock } from './search-menu-filter-block';
import { StateContext } from './state-provider';

export const SearchMenuItemFilter = ({
  selectedItem,
  setResultsListItems,
  resultsListItems,
  setResultsListOpen,
  setSelectedItem,
}) => {
  const { selectedOptions, setSelectedOptions } = useContext(StateContext);
  const { setSelectedOptionsTitle, selectedOptionsTitle } = useContext(StateContext);
  const { position } = usePosition();

  const navigate = useNavigate();
  const [isFiltersSelected, setIsFiltersSelected] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const dispatch = useDispatch();
  const fetchedData = useSelector(cardsSelector);

  const getDefaultStateMapping = () => ({
    discount: [],
    discipline: [],
    tournament: [],
    participant: [],
    standing: [],
    direction: [],
    ball: [],
    price: [],
    service: [],
    gameType: 'sport',
    location: {
      preferredDistance: 10_000,
      currentLat: position ? position?.latitude : 0,
      currentLon: position ? position?.longitude : 0,
    },
  });

  const [filterTotalOptions, setFilterTotalOptions] = useState(getDefaultStateMapping);
  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setFilterTotalOptions({
      ...filterTotalOptions,
      location: {
        ...filterTotalOptions?.location,
        currentLat: position && position?.latitude,
        currentLon: position && position?.longitude,
      },
      eventType: selectedItem?.eventType,
    });
  }, [position]);

  const setFilerData = useCallback(
    debounce(
      () =>
        setFilterTotalOptions(prevState => {
          dispatch(locationEvent({ skip: 0, take: 100, where: prevState }));
          return prevState;
        }),
      100,
    ),
    [],
  );

  useEffect(() => {
    async function effect() {
      const result = await dispatch(
        locationEvent({ skip: 0, take: 100, where: filterTotalOptions }),
      );
      setIsLoaded(true);
    }
    effect();
  }, []);

  useEffect(() => {
    setFilerData();
    setResultsListItems(fetchedData);
    // fetch(${process.env.REACT_APP_API_URL}/event, requestObject)
    //   .then((response) => {
    //     if (!response.ok) {
    //       throw new Error("response isn't Ok");
    //     }
    //     return response.json();
    //   })
    //   .then((data) => {
    //     setResultsListItems(data);
    //   })
    //   .catch((error) => {
    //     console.error(error);
    //   });
  }, [filterTotalOptions]);

  useEffect(() => {
    const hasSelectedFilters = Object.values(filterTotalOptions).some(value => {
      if (Array.isArray(value)) {
        return value?.length > 0;
      }
      return false;
    });
    setIsFiltersSelected(hasSelectedFilters);
  }, [filterTotalOptions]);

  const handleNavigate = () => {
    navigate(-1);
    setSelectedItem();
  };

  const handleClear = () => {
    setSelectedOptions([]);
    setSelectedOptionsTitle([]);
  };

  function scrollHandler() {
    if (window.scrollY > scrollValue && scrollValue > 50) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setScrollValue(window.scrollY);
  }

  window.addEventListener('scroll', scrollHandler);

  return (
    <div className="global-container">
      <div className="fixed top-0 z-10 w-full bg-[white]">
        <HeaderColorBack onClick={handleNavigate} />
      </div>

      <div
        style={{
          paddingTop: px(80),
          paddingBottom: px(22),
        }}
      >
        <div className="search-menu-item-filter-content">
          <p
            style={{
              width: px(210),
              fontSize: px(32),
              lineHeight: px(32),
            }}
            className="font-light"
          >
            {selectedItem?.title}
          </p>
          <div className="search-menu-item-filter-horiz-slider">
            <div className="search-menu-item-filter-horiz-slider-data">
              <div style={{ display: 'block', width: px(78), textAlign: 'right' }}>
                <p style={{ display: 'inline' }}>
                  {filterTotalOptions?.location?.preferredDistance === 10_000
                    ? '\u221E'
                    : filterTotalOptions?.location?.preferredDistance}
                </p>
                <span>км</span>
              </div>
              <div style={{ display: 'block', width: px(78), textAlign: 'right' }}>
                <p style={{ display: 'inline' }}>{isLoaded && fetchedData?.length}</p>
                <span>шт.</span>
              </div>
            </div>
            <RangeSlider
              min={0}
              marks={[8535]}
              max={10_000}
              value={filterTotalOptions?.location?.preferredDistance}
              onChange={preferredDistance =>
                setFilterTotalOptions({
                  ...filterTotalOptions,
                  location: {
                    ...filterTotalOptions?.location,
                    preferredDistance,
                  },
                })
              }
            />
          </div>

          <div className="search-menu-item-filter-items">
            {selectedItem?.filters?.map(filter => (
              <SearchMenuFilterBlock
                selectedOptionsTitle={selectedOptionsTitle}
                setSelectedOptionsTitle={setSelectedOptionsTitle}
                key={filter?.value}
                filter={filter}
                onChange={selected => {
                  setFilterTotalOptions({
                    ...filterTotalOptions,
                    [filter?.value]: selected,
                  });
                }}
                position={position}
              />
            ))}
            <Button
              marginTop={0}
              borderRadius={0}
              height={60}
              onClick={() => {
                setResultsListOpen(true);
                handleNavigate();
              }}
              disabled={!isFiltersSelected}
            >
              Применить
            </Button>
            <div
              id="scroll"
              style={{
                gap: px(10),
                bottom: px(-8),
              }}
              className={` row  fixed  left-1/2 z-[1000] flex  -translate-x-1/2 -translate-y-1/2 transform items-center justify-center transition-all duration-200
             ${isVisible ? 'opacity-100' : 'opacity-0'} `}
            >
              {!!selectedOptions?.length && (
                <RoundedButton onClick={handleClear} bgShadow>
                  <Icon
                    type={TypesIcon.ROUNDEDRETURN}
                    viewBox="0 0 28.451 26.164"
                    width={px(28.451)}
                    height={px(26.164)}
                  />
                </RoundedButton>
              )}
              <RoundedButton onClick={handleNavigate} bgShadow>
                <Icon
                  type={TypesIcon.SEARCH}
                  viewBox="0 0 22.357 22.357"
                  width={px(22.357)}
                  height={px(22.357)}
                  fill="#0a84fe"
                />
              </RoundedButton>
            </div>
          </div>
          <div />
        </div>
      </div>
    </div>
  );
};
