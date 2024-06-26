import { debounce } from 'lodash';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { locationEvent } from '../actions/event';
import { px } from '../constants/Px';
import usePosition from '../hooks/usePosition';
import { BackButton, CircleButton, Icon } from '../new-architecture/shared';
import { cardsSelector } from '../selectors/event';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { RangeSlider } from './range-slider';
import { SearchMenuFilterBlock } from './search-menu-filter-block';
import { StateContext } from './state-provider';

export const SearchMenuItemFilter = ({
  selectedItem,
  setResultsListItems,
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
    // gameType: 'sport',
    location: {
      preferredDistance: 10_000,
      currentLat: position ? position?.latitude : 0,
      currentLon: position ? position?.longitude : 0,
    },
  });

  const [filterTotalOptions, setFilterTotalOptions] = useState(getDefaultStateMapping);
  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [type, setType] = useState();

  useEffect(() => {
    setFilterTotalOptions({
      ...filterTotalOptions,
      location: {
        ...filterTotalOptions?.location,
        currentLat: position && position?.latitude,
        currentLon: position && position?.longitude,
      },
      // eventType: selectedItem?.eventType,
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
  }, [filterTotalOptions]);
  const filtersCount = useMemo(() => (isLoaded ? fetchedData?.length : 0), [isLoaded, fetchedData]);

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

  console.log(selectedItem);

  return (
    <div className="global-container">
      <BackButton onClick={handleNavigate} />
      <div
        style={{
          paddingTop: px(20),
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
                <p style={{ display: 'inline' }}>{filtersCount}</p>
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

          <div className="flex justify-between" style={{ marginBottom: px(20) }}>
            <div
              style={{
                width: px(90),
                height: px(222),
                border: '1px solid #444444',
                borderRadius: px(15),
                backgroundColor: type === 'FISHING' ? '#082341' : '#FFFFFF',
                paddingTop: px(20),
                paddingBottom: px(10),
                textAlign: 'center',
                color: type === 'FISHING' ? '#FFFFFF' : '#000000',
              }}
            >
              <div
                style={{
                  paddingRight: px(19.9),
                  paddingLeft: px(19.9),
                  height: px(43),
                  marginBottom: px(12),
                }}
              >
                <Icon
                  type={TypesIcon.BIGFISH}
                  viewBox="0 0 50.226 22.966"
                  width={px(50.226)}
                  height={px(22.966)}
                />
              </div>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>МОСТИК</p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                НАВЕС
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                ДОМИК
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                FREE ZONE
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                ...
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginTop: px(10),
                  marginBottom: px(10),
                }}
              >
                РЫБАЛКА
              </p>
              <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
                <Checkbox checked={type === 'FISHING'} onChange={() => setType('FISHING')} />
              </div>
            </div>

            <div
              style={{
                width: px(90),
                height: px(222),
                border: '1px solid #444444',
                borderRadius: px(15),
                backgroundColor: type === 'REST' ? '#082341' : '#FFFFFF',
                paddingTop: px(20),
                paddingBottom: px(10),
                textAlign: 'center',
                color: type === 'REST' ? '#FFFFFF' : '#000000',
              }}
            >
              <div
                style={{
                  paddingRight: px(36),
                  paddingLeft: px(36),
                  height: px(43),
                  marginBottom: px(12),
                }}
              >
                <Icon
                  type={TypesIcon.RELAX}
                  viewBox="0 0 17.987 42.916"
                  width={px(17.987)}
                  height={px(42.916)}
                />
              </div>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>ОТЕЛЬ</p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                КОТТЕДЖ
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                БЕСЕДКА
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                БАНЯ, САУНА
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                ...
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginTop: px(10),
                  marginBottom: px(10),
                }}
              >
                ОТДЫХ
              </p>
              <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
                <Checkbox checked={type === 'REST'} onChange={() => setType('REST')} />
              </div>
            </div>
            <div
              style={{
                width: px(90),
                height: px(222),
                border: '1px solid #444444',
                borderRadius: px(15),
                backgroundColor: type === 'SERVICE' ? '#082341' : '#FFFFFF',
                paddingTop: px(20),
                paddingBottom: px(10),
                textAlign: 'center',
                color: type === 'SERVICE' ? '#FFFFFF' : '#000000',
              }}
            >
              <div
                style={{
                  paddingRight: px(16.5),
                  paddingLeft: px(21.1),
                  height: px(43),
                  marginBottom: px(12),
                }}
              >
                <Icon
                  type={TypesIcon.BOAT}
                  viewBox="0 0 52.429 42.517"
                  width={px(52.429)}
                  height={px(42.517)}
                />
              </div>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>ЛОДКА</p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                СНАСТИ
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                ПРИКОРМКА
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                ОБОРУДОВАНИЕ
              </p>
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  marginTop: px(-1),
                }}
              >
                ...
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginTop: px(10),
                  marginBottom: px(10),
                }}
              >
                УСЛУГИ
              </p>
              <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
                <Checkbox checked={type === 'SERVICE'} onChange={() => setType('SERVICE')} />
              </div>
            </div>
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
              // disabled={!isFiltersSelected}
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
                <CircleButton
                  onClick={handleClear}
                  icon={{
                    type: TypesIcon.ROUNDEDRETURN,
                    viewBox: '0 0 28.451 26.164',
                    width: px(28.451),
                    height: px(26.164),
                    className: 'text-[#0a84fe]',
                    fill: '#0a84fe',
                  }}
                />
              )}
              <CircleButton
                onClick={handleNavigate}
                icon={{
                  type: TypesIcon.SEARCH,
                  viewBox: '0 0 22.357 22.357',
                  width: px(22.357),
                  height: px(22.357),
                  className: 'text-[#0a84fe]',
                  fill: '#0a84fe',
                }}
              />
            </div>
          </div>
          <div />
        </div>
      </div>
    </div>
  );
};
