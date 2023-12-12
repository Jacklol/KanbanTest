import React, { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { px } from '../constants/Px';
import usePosition from '../hooks/usePosition';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { Button } from './button';
import RangeSlider from './range-slider';
import RoundedButton from './rounded-button';
import { SearchMenuFilterBlock } from './search-menu-filter-block';
import { StateContext } from './state-provider';
import { useDispatch, useSelector } from 'react-redux';
import { cardsSelector } from '../selectors/event';
import { locationEvent } from '../actions/event';
import { HeaderColorBack } from './header-colorback';

export const SearchMenuItemFilter = ({
  selectedItem,
  setResultsListItems,
  resultsListItems,
  setResultsListOpen,
  setSelectedItem,
}) => {
  const prevScrollTop = useRef(0);
  const { selectedOptions, setSelectedOptions } = useContext(StateContext);
  const { position } = usePosition();

  const navigate = useNavigate();
  const [isFiltersSelected, setIsFiltersSelected] = useState(false);
  const [scrollActive, setScrollActive] = useState(false);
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
      preferredDistance: 200,
      currentLat: position ? position?.latitude : 0,
      currentLon: position ? position?.longitude : 0,
    },
  });

  const [filterTotalOptions, setFilterTotalOptions] = useState(getDefaultStateMapping);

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

  useEffect(() => {
    dispatch(locationEvent({ skip: 0, take: 100, where: filterTotalOptions }));
    setResultsListItems(fetchedData);
    // fetch(`${process.env.REACT_APP_API_URL}/event`, requestObject)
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
    const hasSelectedFilters = Object.values(filterTotalOptions).some((value) => {
      if (Array.isArray(value)) {
        return value?.length > 0;
      }
      return false;
    });
    setIsFiltersSelected(hasSelectedFilters);
  }, [filterTotalOptions]);

  const handleNavigate = () => {
    navigate(-1);
    setSelectedItem(null);
  };

  const handleClear = () => {
    setSelectedOptions([]);
  };

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('scroll');
      const scrollTop = element.scrollTop;
      const height = element.scrollHeight - element.clientHeight - 110;

      if (scrollTop > height || scrollTop > prevScrollTop.current) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;
    };

    const element = document.getElementById('scroll');
    element.addEventListener('scroll', handleScroll);
    return () => element.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='search-menu-item-filter-container'>
      <HeaderColorBack onClick={handleNavigate} />
      <div id='scroll' className='search-menu-item-filter-overflow '>
        <div
          className='search-menu-item-filter-content'
          style={{
            paddingBottom: px(80),
          }}
        >
          <p
            style={{
              paddingTop: px(20),
              width: px(210),
              fontSize: px(32),
              lineHeight: px(32),
            }}
            className='font-light'
          >
            {selectedItem?.title}
          </p>
          {position && (
            <div className='search-menu-item-filter-horiz-slider'>
              <div className='search-menu-item-filter-horiz-slider-data'>
                <div>
                  <p>{filterTotalOptions?.location?.preferredDistance}</p>
                  <span>км</span>
                </div>
                <div>
                  <p>{resultsListItems?.data?.length}</p>
                  <span>шт.</span>
                </div>
              </div>
              <RangeSlider
                min={0}
                marks={[500]}
                max={600}
                value={filterTotalOptions?.location?.preferredDistance}
                onChange={(preferredDistance) =>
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
          )}
          <div className='search-menu-item-filter-items'>
            {selectedItem?.filters?.map((filter) => {
              return (
                <SearchMenuFilterBlock
                  key={filter?.value}
                  filter={filter}
                  onChange={(selected) => {
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      [filter?.value]: selected,
                    });
                  }}
                  position={position}
                />
              );
            })}
            <div
              style={{
                gap: `${px(10)}`,
                bottom: px(-8),
              }}
              className={`${
                !scrollActive && 'opacity-0 overflow-hidden'
              } fixed  left-1/2  z-[1000] -translate-x-1/2 -translate-y-1/2 transform flex row justify-center items-center`}
            >
              {!!selectedOptions?.length && (
                <RoundedButton onClick={handleClear} bgShadow>
                  <Icon
                    type={TypesIcon.ROUNDEDRETURN}
                    viewBox='0 0 28.451 26.164'
                    width={px(28.451)}
                    height={px(26.164)}
                  />
                </RoundedButton>
              )}
              <RoundedButton onClick={handleNavigate} bgShadow>
                <Icon
                  type={TypesIcon.SEARCH}
                  viewBox='0 0 22.357 22.357'
                  width={px(22.357)}
                  height={px(22.357)}
                />
              </RoundedButton>
            </div>
          </div>
          <div>
            <Button
              marginTop={0}
              borderRadius={0}
              height={60}
              onClick={() => setResultsListOpen(true)}
              disabled={!isFiltersSelected}
            >
              Применить
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
