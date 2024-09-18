/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable unicorn/prefer-switch */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable import/no-cycle */
import {
  getCompetitions,
  getFishingObjects,
  getGuides,
  getObjects,
  getRestObjects,
  getServiceObjects,
} from '@actions/filters/thunks';
import { profileTypes } from '@constants/Component';
import { px } from '@constants/Px';
import usePosition from '@hooks/usePosition';
import { filtersSelector } from '@selectors/filters';
import { TypesIcon } from '@types/TypesIcon';
import { debounce } from 'lodash';
import React, {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { LocationTypes } from '@/new-architecture/booking/constants/types';

import { Division } from '../new-architecture/profile/offers/components/fishing-menu/components/sector-form/components';
import { BackButton, CircleButton, Icon, ScrollButtonsContainer } from '../new-architecture/shared';
import { CheckboxFieldGroup } from '../new-architecture/shared/checkbox-field-group';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { EventsCards } from './events-cards';
import { RangeSlider } from './range-slider';
import { StateContext } from './state-provider';

export const SearchMenuItemFilter = ({ selectedItem, setSelectedItem }) => {
  const { position } = usePosition();

  const navigate = useNavigate();
  const [isFiltersSelected, setIsFiltersSelected] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const dispatch = useDispatch();
  const filterCompetitions = useSelector(filtersSelector.competitions);
  const filteGuides = useSelector(filtersSelector.guides);
  const filterObjects = useSelector(filtersSelector.objects);
  const filterFishing = useSelector(filtersSelector.fishing);
  const filterRest = useSelector(filtersSelector.rest);
  const filterService = useSelector(filtersSelector.service);
  const [isFishing, setIsFishing] = useState(false);
  const [isRest, setIsRest] = useState(false);
  const [isService, setIsService] = useState(false);
  const [isCompetition, setIsCompetition] = useState(false);
  const [isGuide, setIsGuide] = useState(false);

  const [division1, setDivision1] = useState(false);
  const [division2, setDivision2] = useState(false);
  const [division3, setDivision3] = useState(false);
  const [type, setType] = useState();
  const [showResults, setShowResults] = useState(false);
  const [resultsListItems, setResultsListItems] = useState([]);

  // Объект без type
  const getDefaultStateMappingObject = () => ({
    distance: 10_000,
    latitude: position ? position?.latitude?.toString() : '0',
    longitude: position ? position?.longitude?.toString() : '0',
  });
  // Объект c type FISHING
  const getDefaultStateMappingObjectFishing = () => ({
    type: LocationTypes.FISHING,
    place: [],
    landscape: [],
    conditions: [],
    objects: [],
    conveniences: [],
    discipline: [],
    direction: [],
    additionalConditions: [],
    fishType: [],
    distance: 10_000,
    latitude: position ? position?.latitude?.toString() : '0',
    longitude: position ? position?.longitude?.toString() : '0',
  });
  // Объект c type REST
  const getDefaultStateMappingObjectRest = () => ({
    type: LocationTypes.REST,
    landscape: [],
    objects: null,
    conveniences: [],
    aquazone: [],
    forRest: [],
    distance: 10_000,
    latitude: position ? position?.latitude?.toString() : '0',
    longitude: position ? position?.longitude?.toString() : '0',
  });
  // Объект c type SERVICE
  const getDefaultStateMappingObjectService = () => ({
    type: LocationTypes.SERVICE,
    services: [],
    distance: 10_000,
    latitude: position ? position?.latitude?.toString() : '0',
    longitude: position ? position?.longitude?.toString() : '0',
  });
  // COMPETITION
  const getDefaultStateMapping = () => ({
    tournamentType: [],
    participantType: [],
    standings: [],
    discipline: [],
    direction: [],
    fishType: [],
    distance: 10_000,
    latitude: position ? position?.latitude?.toString() : '0',
    longitude: position ? position?.longitude?.toString() : '0',
  });
  // GUIDE
  const getDefaultStateMappingGuide = () => ({
    tournamentType: [],
    participantType: [],
    standings: [],
    discipline: [],
    direction: [],
    fishType: [],
    service: [],
    distance: 10_000,
    latitude: position ? position?.latitude?.toString() : '0',
    longitude: position ? position?.longitude?.toString() : '0',
  });
  // стейт либо COMPETITION, либо GUIDE, либо объект без type
  const [filterTotalOptions, setFilterTotalOptions] = useState(
    selectedItem?.eventType === 'guide'
      ? getDefaultStateMappingGuide
      : selectedItem?.eventType === 'competition'
        ? getDefaultStateMapping
        : getDefaultStateMappingObject,
  );
  // стейт объект FISHING
  const [filterTotalOptionsFishing, setFilterTotalOptionsFishing] = useState(
    getDefaultStateMappingObjectFishing,
  );
  // стейт объект REST
  const [filterTotalOptionsRest, setFilterTotalOptionsRest] = useState(
    getDefaultStateMappingObjectRest,
  );
  // стейт объект SERVICE
  const [filterTotalOptionsService, setFilterTotalOptionsService] = useState(
    getDefaultStateMappingObjectService,
  );

  useEffect(() => {
    setFilterTotalOptions({
      ...filterTotalOptions,

      latitude: position && position?.latitude?.toString(),
      longitude: position && position?.longitude?.toString(),
    });

    setFilterTotalOptionsFishing({
      ...filterTotalOptionsFishing,

      latitude: position && position?.latitude?.toString(),
      longitude: position && position?.longitude?.toString(),
    });

    setFilterTotalOptionsRest({
      ...filterTotalOptionsRest,

      latitude: position && position?.latitude?.toString(),
      longitude: position && position?.longitude?.toString(),
    });

    setFilterTotalOptionsService({
      ...filterTotalOptionsService,

      latitude: position && position?.latitude?.toString(),
      longitude: position && position?.longitude?.toString(),
    });
  }, [position]);

  useEffect(() => {
    if (
      filterTotalOptionsFishing?.place?.length > 0 ||
      filterTotalOptionsFishing?.landscape?.length > 0 ||
      filterTotalOptionsFishing?.conditions?.length > 0 ||
      filterTotalOptionsFishing?.objects?.length > 0 ||
      filterTotalOptionsFishing?.conveniences?.length > 0 ||
      filterTotalOptionsFishing?.fishingType ||
      filterTotalOptionsFishing?.discountsFilter ||
      filterTotalOptionsFishing?.discipline?.length > 0 ||
      filterTotalOptionsFishing?.direction?.length > 0 ||
      filterTotalOptionsFishing?.additionalConditions?.length > 0 ||
      filterTotalOptionsFishing?.fishType?.length > 0
    )
      setIsFishing(true);
    else setIsFishing(false);
  }, [JSON.stringify(filterTotalOptionsFishing)]);

  useEffect(() => {
    if (
      filterTotalOptionsRest?.aquazone?.length > 0 ||
      filterTotalOptionsRest?.landscape?.length > 0 ||
      filterTotalOptionsRest?.conditions?.length > 0 ||
      filterTotalOptionsRest?.objects?.length > 0 ||
      filterTotalOptionsRest?.conveniences?.length > 0 ||
      filterTotalOptionsRest?.discountsFilter ||
      filterTotalOptionsRest?.forRest?.length > 0
    )
      setIsRest(true);
    else setIsRest(false);
  }, [JSON.stringify(filterTotalOptionsRest)]);

  useEffect(() => {
    if (
      filterTotalOptions?.tournamentType?.length > 0 ||
      filterTotalOptions?.participantType?.length > 0 ||
      filterTotalOptions?.standings?.length > 0 ||
      filterTotalOptions?.discipline?.length > 0 ||
      filterTotalOptions?.direction?.length > 0 ||
      filterTotalOptions?.fishType?.length > 0 ||
      filterTotalOptions?.pricePerHour
    )
      setIsCompetition(true);
    else setIsCompetition(false);

    if (
      filterTotalOptions?.tournamentType?.length > 0 ||
      filterTotalOptions?.participantType?.length > 0 ||
      filterTotalOptions?.standings?.length > 0 ||
      filterTotalOptions?.discipline?.length > 0 ||
      filterTotalOptions?.direction?.length > 0 ||
      filterTotalOptions?.fishType?.length > 0 ||
      filterTotalOptions?.service?.length > 0
    )
      setIsGuide(true);
    else setIsGuide(false);
  }, [JSON.stringify(filterTotalOptions)]);

  useEffect(() => {
    if (
      filterTotalOptionsService?.services?.length > 0 ||
      filterTotalOptionsService?.discountsFilter
    )
      setIsService(true);
    else setIsService(false);
  }, [JSON.stringify(filterTotalOptionsService)]);

  const setFilerData = useCallback(
    debounce(() => {
      if (selectedItem?.eventType === profileTypes.OBJECT) {
        if (type === LocationTypes.FISHING) {
          setFilterTotalOptionsFishing(prevState => {
            dispatch(
              getFishingObjects({
                data: {
                  ...prevState,
                  place: prevState?.place?.map(p => ({ name: p })),
                  conveniences: prevState?.conveniences?.map(p => ({ name: p })),
                  objectType: prevState?.objectType ? { [prevState?.objectType]: 'true' } : null,
                },
              }),
            );
            return prevState;
          });
        } else if (type === LocationTypes.REST)
          setFilterTotalOptionsRest(prevState => {
            dispatch(
              getRestObjects({
                data: {
                  ...prevState,
                  place: prevState?.place?.map(p => ({ name: p })),
                  conveniences: prevState?.conveniences?.map(p => ({ name: p })),
                  objects: prevState?.objects ? [prevState?.objects] : null,
                  objectType: prevState?.objectType ? { [prevState?.objectType]: 'true' } : null,
                },
              }),
            );
            return prevState;
          });
        else if (type === LocationTypes.SERVICE)
          setFilterTotalOptionsService(prevState => {
            dispatch(
              getServiceObjects({
                data: {
                  ...prevState,
                  services:
                    prevState?.services && prevState?.services?.length !== 0
                      ? [prevState?.services]
                      : null,
                },
              }),
            );
            return prevState;
          });
        else
          setFilterTotalOptions(prevState => {
            dispatch(getObjects({ data: prevState }));
            return prevState;
          });
      } else {
        setFilterTotalOptions(prevState => {
          dispatch(
            selectedItem?.eventType === 'guide'
              ? getGuides({ data: prevState })
              : getCompetitions({ data: prevState }),
          );
          return prevState;
        });
      }
    }, 100),
    [type],
  );

  useEffect(() => {
    async function effect() {
      const result = await dispatch(
        selectedItem?.eventType === 'guide'
          ? getGuides({ data: filterTotalOptions })
          : selectedItem?.eventType === 'competition'
            ? getCompetitions({ data: filterTotalOptions })
            : getObjects({
                data: {
                  filterTotalOptions,
                  // place: filterTotalOptions.place.map(p => ({ name: p })),
                  // conveniences: filterTotalOptions.conveniences.map(p => ({ name: p })),
                },
              }),
      );
      setIsLoaded(true);
    }
    effect();
  }, []);

  const getResultObjects = () => {
    if (
      (isFishing === true && filterFishing?.length === 0) ||
      (isRest === true && filterRest?.length === 0) ||
      (isService === true && filterService?.length === 0)
    )
      return [];
    if (isFishing === true && isRest === true && isService === true) {
      return filterFishing
        ?.filter(i => filterRest?.map(rest => rest.id)?.includes(i.id))
        ?.filter(i => filterService?.map(service => service.id)?.includes(i.id));
    }
    if (isFishing === true && isRest === true && isService === false) {
      return filterFishing?.filter(i => filterRest?.map(rest => rest.id)?.includes(i.id));
    }
    if (isFishing === true && isRest === false && isService === true) {
      return filterFishing?.filter(i => filterService?.map(rest => rest.id)?.includes(i.id));
    }
    if (isFishing === false && isRest === true && isService === true) {
      return filterRest?.filter(i => filterService?.map(rest => rest.id)?.includes(i.id));
    }
    if (isFishing === true && isRest === false && isService === false) {
      return filterFishing;
    }
    return isFishing === false && isRest === true && isService === false
      ? filterRest
      : filterService;
  };

  useEffect(() => {
    setFilerData();
    setResultsListItems(
      selectedItem?.eventType === 'guide'
        ? filteGuides
        : selectedItem?.eventType === 'competition'
          ? filterCompetitions
          : !isFishing && !isRest && !isService
            ? filterObjects
            : getResultObjects(),
    );
  }, [
    filterTotalOptions,
    filterTotalOptionsFishing,
    filterTotalOptionsRest,
    filterTotalOptionsService,
    JSON.stringify(filterCompetitions),
    JSON.stringify(filteGuides),
    JSON.stringify(filterObjects),
    JSON.stringify(filterFishing),
    JSON.stringify(filterRest),
    JSON.stringify(filterService),
  ]);

  const getCount = () => {
    if (
      (isFishing === true && filterFishing?.length === 0) ||
      (isRest === true && filterRest?.length === 0) ||
      (isService === true && filterService?.length === 0)
    )
      return 0;
    if (isFishing === true && isRest === true && isService === true)
      return filterFishing
        ?.filter(i => filterRest?.map(rest => rest.id)?.includes(i.id))
        ?.filter(i => filterService?.map(service => service.id)?.includes(i.id))?.length;
    if (isFishing === true && isRest === true && isService === false)
      return filterFishing?.filter(i => filterRest?.map(rest => rest.id)?.includes(i.id))?.length;
    if (isFishing === true && isRest === false && isService === true)
      return filterFishing?.filter(i => filterService?.map(rest => rest.id)?.includes(i.id))
        ?.length;
    if (isFishing === false && isRest === true && isService === true)
      return filterRest?.filter(i => filterService?.map(rest => rest.id)?.includes(i.id))?.length;
    if (isFishing === true && isRest === false && isService === false) return filterFishing?.length;
    if (isFishing === false && isRest === true && isService === false) return filterRest?.length;
    return filterService?.length;
  };

  const filtersCount = useMemo(
    () =>
      isLoaded
        ? selectedItem?.eventType === 'guide'
          ? filteGuides?.length
          : selectedItem?.eventType === 'competition'
            ? filterCompetitions?.length
            : !isFishing && !isRest && !isService
              ? filterObjects?.length
              : getCount()
        : 0,
    [
      isLoaded,
      filterCompetitions,
      filteGuides,
      filterObjects,
      filterFishing,
      filterRest,
      filterService,
      type,
    ],
  );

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
    if (type === LocationTypes.FISHING)
      setFilterTotalOptionsFishing({
        ...filterTotalOptionsFishing,
        type: LocationTypes.FISHING,
        place: [],
        landscape: [],
        conditions: [],
        objects: [],
        conveniences: [],
        discipline: [],
        direction: [],
        discountsFilter: null,
        additionalConditions: [],
        fishType: [],
        fishingType: null,
      });
    if (type === LocationTypes.REST)
      setFilterTotalOptionsRest({
        ...filterTotalOptionsRest,
        type: LocationTypes.REST,
        landscape: [],
        objects: null,
        discountsFilter: null,
        conveniences: [],
        aquazone: [],
        forRest: [],
      });
    if (type === LocationTypes.SERVICE)
      setFilterTotalOptionsService({
        ...filterTotalOptionsService,
        type: LocationTypes.SERVICE,
        services: null,
        discountsFilter: null,
      });

    if (selectedItem?.eventType === 'guide')
      setFilterTotalOptions({
        ...filterTotalOptions,
        tournamentType: [],
        participantType: [],
        standings: [],
        discipline: [],
        direction: [],
        fishType: [],
        service: [],
        pricePerHour: null,
      });

    if (selectedItem?.eventType === 'competition')
      setFilterTotalOptions({
        ...filterTotalOptions,
        tournamentType: [],
        participantType: [],
        standings: [],
        discipline: [],
        direction: [],
        fishType: [],
      });
  };

  useLayoutEffect(() => {
    if (
      filterTotalOptionsFishing?.place?.includes?.('free') &&
      !filterTotalOptionsFishing?.place?.includes?.('winterFromIce')
    ) {
      if (filterTotalOptionsFishing?.place?.length > 2)
        setFilterTotalOptionsFishing({
          ...filterTotalOptionsFishing,
          place: ['free', filterTotalOptionsFishing?.place?.filter(p => p !== 'free')?.[1]],
        });
    } else if (
      filterTotalOptionsFishing?.place?.includes?.('winterFromIce') &&
      !filterTotalOptionsFishing?.place?.includes?.('free')
    ) {
      if (filterTotalOptionsFishing?.place?.length > 2)
        setFilterTotalOptionsFishing({
          ...filterTotalOptionsFishing,
          place: [
            'winterFromIce',
            filterTotalOptionsFishing?.place?.filter(p => p !== 'winterFromIce')?.[1],
          ],
        });
    } else if (filterTotalOptionsFishing?.place?.length > 1)
      setFilterTotalOptionsFishing({
        ...filterTotalOptionsFishing,
        place: [filterTotalOptionsFishing?.place[1]],
      });
  }, [filterTotalOptionsFishing?.place]);

  const { setShowSearch } = useContext(StateContext);

  useEffect(() => () => setShowSearch(false), []);

  return (
    <div className="global-container" style={{ overflowX: 'hidden' }}>
      {!showResults && <BackButton onClick={handleNavigate} />}
      {!showResults && (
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
                    {filterTotalOptions?.distance === 10_000
                      ? '\u221E'
                      : filterTotalOptions?.distance}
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
                value={filterTotalOptions?.distance}
                onChange={distance => {
                  setFilterTotalOptions({
                    ...filterTotalOptions,
                    distance,
                  });
                  setFilterTotalOptionsFishing({
                    ...filterTotalOptionsFishing,
                    distance,
                  });
                  setFilterTotalOptionsRest({
                    ...filterTotalOptionsRest,
                    distance,
                  });
                  setFilterTotalOptionsService({
                    ...filterTotalOptionsService,
                    distance,
                  });
                }}
              />
            </div>

            {selectedItem?.eventType === profileTypes.OBJECT && (
              <div className="flex justify-between" style={{ marginBottom: px(20) }}>
                <div
                  style={{
                    width: px(90),
                    height: px(222),
                    border: '1px solid #444444',
                    borderRadius: px(15),
                    backgroundColor: isFishing ? '#082341' : '#FFFFFF',
                    paddingTop: px(20),
                    paddingBottom: px(10),
                    textAlign: 'center',
                    color: isFishing ? '#FFFFFF' : '#000000',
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
                      className={isFishing ? '' : 'invert'}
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
                    <Checkbox
                      checked={type === LocationTypes.FISHING}
                      onChange={() => setType(LocationTypes.FISHING)}
                      scrollDisable
                    />
                  </div>
                </div>

                <div
                  style={{
                    width: px(90),
                    height: px(222),
                    border: '1px solid #444444',
                    borderRadius: px(15),
                    backgroundColor: isRest ? '#082341' : '#FFFFFF',
                    paddingTop: px(20),
                    paddingBottom: px(10),
                    textAlign: 'center',
                    color: isRest ? '#FFFFFF' : '#000000',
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
                      className={isRest ? '' : 'invert'}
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
                    <Checkbox
                      checked={type === LocationTypes.REST}
                      onChange={() => setType(LocationTypes.REST)}
                      scrollDisable
                    />
                  </div>
                </div>
                <div
                  style={{
                    width: px(90),
                    height: px(222),
                    border: '1px solid #444444',
                    borderRadius: px(15),
                    backgroundColor: isService ? '#082341' : '#FFFFFF',
                    paddingTop: px(20),
                    paddingBottom: px(10),
                    textAlign: 'center',
                    color: isService ? '#FFFFFF' : '#000000',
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
                    <Checkbox
                      checked={type === LocationTypes.SERVICE}
                      onChange={() => setType(LocationTypes.SERVICE)}
                      scrollDisable
                    />
                  </div>
                </div>
              </div>
            )}

            <div
              style={{
                height:
                  selectedItem?.eventType === profileTypes.OBJECT && type === LocationTypes.FISHING
                    ? 'auto'
                    : 0,
                overflow: 'hidden',
              }}
            >
              <div style={{ marginBottom: px() }}>
                <CheckboxFieldGroup
                  scrollDisable
                  title="Скидки. Акции"
                  id="discountsFilter"
                  items={[
                    { label: 'Скидки', value: 'discount' },
                    { label: 'Акции', value: 'promotion' },
                  ]}
                  value={filterTotalOptionsFishing.discountsFilter}
                  onChange={discountsFilter =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      discountsFilter,
                    })
                  }
                />
              </div>

              <Division
                title="Берег.Ландшафт"
                open={division1}
                onToggle={open => setDivision1(open)}
                type={type}
                icon={{
                  iconType: TypesIcon.WATERSIDE,
                  iconWidth: px(31),
                  iconHeight: px(30),
                  viewBox: '0 0 31 30',
                }}
              >
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Берег"
                  items={[
                    { label: 'FREE ZONE', value: 'free' },
                    { label: 'ЗИМНЯЯ СО ЛЬДА', value: 'winterFromIce' },
                    { label: 'Мостик', value: 'bridge' },
                    { label: 'Понтон', value: 'pontoon' },
                    { label: 'Английский', value: 'english' },
                    { label: 'Дикий берег', value: 'wild' },
                  ]}
                  value={filterTotalOptionsFishing.place}
                  onChange={place =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      place,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Ландшафт"
                  items={[
                    { label: 'Поле, равнина', value: 'field' },
                    { label: 'Редкие деревья', value: 'tree' },
                    { label: 'Лесопосадка', value: 'trees' },
                    { label: 'Лес', value: 'forest' },
                    { label: 'Газон', value: 'lawn' },
                    { label: 'Возвышенность', value: 'hill' },
                    { label: 'Низменность', value: 'lowland' },
                  ]}
                  value={filterTotalOptionsFishing.landscape}
                  onChange={landscape =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      landscape,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Условия на месте"
                  items={[
                    { id: 1, label: 'Стоянка у места ловли', value: 'parking' },
                    { id: 2, label: 'Электричество', value: 'electricity' },
                    { id: 3, label: 'Wi-Fi', value: 'wifi' },
                    { id: 4, label: 'Видеонаблюдение', value: 'video' },
                    { id: 5, label: 'Туалет', value: 'toilet' },
                    { id: 6, label: 'Уборка мусора', value: 'cleaning' },
                  ]}
                  value={filterTotalOptionsFishing.conditions}
                  onChange={conditions =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      conditions,
                    })
                  }
                  paddingBottom={px(20)}
                />
                <div />
              </Division>
              <Division
                title="Объект"
                open={division2}
                onToggle={open => setDivision2(open)}
                type={type}
                icon={{
                  iconType: TypesIcon.HOUSE,
                  iconWidth: px(27),
                  iconHeight: px(30),
                  viewBox: '0 0 27 30',
                }}
              >
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Объект на берегу"
                  items={[
                    { label: 'Навес, шатер, зонт,...', value: 'tent' },
                    { label: 'Беседка', value: 'alcove' },
                    { label: 'Домик', value: 'house' },
                    { label: 'Эко-Домик', value: 'ecoHouse' },
                    { label: 'Вагончик', value: 'trailer' },
                    { label: 'Сафари - тент,лодж,...', value: 'safari' },
                    { label: 'Коттедж', value: 'cottage' },
                    { label: 'Баня, сауна, …', value: 'bath' },
                  ]}
                  value={filterTotalOptionsFishing.objects}
                  onChange={objects =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      objects,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  title="Тип объекта"
                  items={[
                    { label: 'Открытый', value: 'opened' },
                    { label: 'Закрытый', value: 'closed' },
                  ]}
                  value={filterTotalOptionsFishing.objectType}
                  onChange={objectType =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      objectType,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Удобства в объекте"
                  items={[
                    { id: 1, label: 'С проживанием', value: 'accommodation' },
                    { id: 2, label: 'Отдых с детьми', value: 'children' },
                    { id: 3, label: 'С домашними животными', value: 'pets' },
                    { id: 4, label: 'Электричество', value: 'electricityInObject' },
                    { id: 5, label: 'Кондиционер', value: 'conditioner' },
                    { id: 6, label: 'Отопление', value: 'heating' },
                    {
                      id: 7,
                      label: 'Спальное место',
                      value: 'bed',
                    },
                    { id: 8, label: 'Мебель (минимум)', value: 'furniture' },
                    { id: 9, label: 'Постельное белье', value: 'bedSheets' },
                    { id: 10, label: 'Телевизор', value: 'tv' },
                    { id: 11, label: 'Электрическая плита', value: 'plate' },
                    { id: 12, label: 'Чайник', value: 'kettle' },
                    { id: 13, label: 'Туалет', value: 'toiletInObject' },
                    { id: 14, label: 'Водопровод', value: 'water' },
                    { id: 15, label: 'Душ', value: 'shower' },
                    { id: 16, label: 'Wi-Fi', value: 'wifiInObject' },
                    { id: 17, label: 'Видеонаблюдение', value: 'videoInObject' },
                    { id: 18, label: 'Охрана', value: 'guard' },
                    { id: 19, label: 'Уборка мусора', value: 'cleaning' },
                  ]}
                  value={filterTotalOptionsFishing.conveniences}
                  onChange={conveniences =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      conveniences,
                    })
                  }
                />
                <div />
              </Division>
              <Division
                title="Рыбалка"
                open={division3}
                onToggle={open => setDivision3(open)}
                type={type}
                icon={{
                  iconType: TypesIcon.FISH,
                  iconWidth: px(43),
                  iconHeight: px(25),
                  viewBox: '0 0 43 25',
                }}
              >
                <CheckboxFieldGroup
                  scrollDisable
                  title="Рыбалка"
                  items={[
                    { id: 1, label: 'Спортивная', value: 'sport' },
                    { id: 2, label: 'Любительская', value: 'love' },
                  ]}
                  radio
                  value={filterTotalOptionsFishing.fishingType}
                  onChange={fishingType =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      fishingType,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  title="Дисциплина"
                  multiple
                  items={[
                    { id: 1, label: 'Карпфишинг', value: 'carpfishing' },
                    { id: 2, label: 'Ловля форели', value: 'troutFishing' },
                    { id: 3, label: 'Фидер. Донка ', value: 'fider' },
                    { id: 4, label: 'Матч', value: 'match' },
                    { id: 5, label: 'Поплавок', value: 'float' },
                    { id: 6, label: 'Спиннинг с берега', value: 'spinningShore' },
                    { id: 7, label: 'Спиннинг с лодок', value: 'spinningBoat' },
                    { id: 8, label: 'Троллинг', value: 'trolling' },
                    { id: 9, label: 'Джиг', value: 'jig' },
                    { id: 10, label: 'Квок', value: 'kvock' },
                    { id: 11, label: 'На живца', value: 'forLiveBait' },
                    { id: 12, label: 'Нахлыст', value: 'flyFishing' },
                    { id: 13, label: 'Тенкара', value: 'tenkara' },
                    { id: 14, label: 'Херабуна', value: 'herabuna' },
                    { id: 15, label: 'Танаго', value: 'tanago' },
                    { id: 16, label: 'Подводная охота', value: 'spearfishing' },
                  ]}
                  value={filterTotalOptionsFishing.discipline}
                  onChange={discipline =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      discipline,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  title="Направление"
                  multiple
                  items={[
                    { id: 1, label: 'Платная', value: 'pay' },
                    { id: 2, label: 'Трофейная (от 20 кг)', value: 'trofei' },
                    { id: 3, label: 'Зимняя со льда', value: 'winter' },
                    { id: 6, label: 'В городе', value: 'city' },
                    { id: 6, label: 'Дикие места', value: 'wildPlace' },
                    { id: 6, label: 'На реках с берега', value: 'river' },
                    { id: 6, label: 'На реках с лодки', value: 'riverBoat' },
                    { id: 6, label: 'На озерах с берега', value: 'lake' },
                    { id: 6, label: 'На озерах с лодки', value: 'lakeBoat' },
                    { id: 6, label: 'Морская с пляжа', value: 'sea' },
                    { id: 6, label: 'Морская в море', value: 'seaSea' },
                    { id: 6, label: 'На затонувших судах', value: 'suda' },
                    { id: 6, label: 'Морская на рифах', value: 'rifs' },
                  ]}
                  value={filterTotalOptionsFishing.direction}
                  onChange={direction =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      direction,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  title="Доп. условия"
                  multiple
                  items={[
                    { id: 1, label: 'Использовать кораблик', value: 'boat' },
                    { id: 2, label: 'Со своей лодкой', value: 'yourBoat' },
                    { id: 3, label: 'Со своей палаткой', value: 'yourTent' },
                  ]}
                  value={filterTotalOptionsFishing.additionalConditions}
                  onChange={additionalConditions =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      additionalConditions,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  title="Виды рыб"
                  multiple
                  items={[
                    { id: 1, label: 'Карп', value: 'carp' },
                    { id: 2, label: 'Сазан', value: 'sazan' },
                    { id: 3, label: 'Белый амур', value: 'whiteAmur' },
                    { id: 4, label: 'Черный амур', value: 'blackAmur' },
                    { id: 5, label: 'Сом обыковенный', value: 'commonCatfish' },
                    { id: 6, label: 'Сом канальный', value: 'channelCatfish' },
                    { id: 7, label: 'Толстолобик', value: 'silverCarp' },
                    { id: 8, label: 'Форель радужная', value: 'rainbowTrout' },
                    { id: 9, label: 'Форель золотая', value: 'goldenTrout' },
                    { id: 10, label: 'Щука', value: 'pike' },
                    { id: 11, label: 'Осетр', value: 'sturgeon' },
                    { id: 12, label: 'Белуга', value: 'belugaSturgeon' },
                    { id: 13, label: 'Линь', value: 'tench' },
                    { id: 14, label: 'Сиг', value: 'sig' },
                    { id: 15, label: 'Судак', value: 'zander' },
                    { id: 16, label: 'Карась', value: 'crucianCarp' },
                    { id: 17, label: 'Окунь', value: 'perch' },
                    { id: 18, label: 'Жерех', value: 'roach' },
                    { id: 19, label: 'Лещ', value: 'bream' },
                    { id: 20, label: 'Хариус европейский', value: 'EuropeanChub' },
                    { id: 21, label: 'Таймень', value: 'taimen' },
                    { id: 22, label: 'Налим', value: 'salmon' },
                    { id: 23, label: 'Язь', value: 'grayling' },
                    { id: 24, label: 'Нельма', value: 'nelma' },
                    { id: 25, label: 'Плотва', value: 'plotva' },
                    { id: 26, label: 'Муксун', value: 'muksun' },
                    { id: 27, label: 'Пелядь', value: 'vendace' },
                    { id: 28, label: 'Красноперка', value: 'ruffe' },
                    { id: 29, label: 'Морской карась', value: 'seaBream' },
                    { id: 30, label: 'Каранакс', value: 'crappie' },
                    { id: 31, label: 'Марлин', value: 'marlin' },
                    { id: 32, label: 'Желтохвост', value: 'yellowtail' },
                    { id: 33, label: 'Ваху', value: 'wahoo' },
                    { id: 34, label: 'Корифена (махи-махи)', value: 'dorado' },
                    { id: 35, label: 'Луциан-кубера', value: 'cuberaSnapper' },
                    { id: 36, label: 'Красный луциан', value: 'redSnapper' },
                    { id: 37, label: 'Снук', value: 'snook' },
                    { id: 38, label: 'Пермит', value: 'permit' },
                    { id: 39, label: 'Тунец', value: 'tuna' },
                    { id: 40, label: 'Камбала', value: 'flounder' },
                    { id: 41, label: 'Кобия', value: 'cobia' },
                    { id: 42, label: 'Королевская макрель', value: 'kingMackerel' },
                    { id: 43, label: 'Горбыль', value: 'mullet' },
                    { id: 44, label: 'Амберджек', value: 'amberjack' },
                    { id: 45, label: 'Рыба-петух', value: 'triggerfish' },
                    { id: 46, label: 'Желтопёрый групер', value: 'yellowfinGrouper' },
                    { id: 47, label: 'Парусник', value: 'sailfish' },
                    { id: 48, label: 'Пятнистая форель', value: 'speckledTrout' },
                    { id: 49, label: 'Барракуда', value: 'barracuda' },
                    { id: 50, label: 'Бонито', value: 'bonito' },
                    { id: 51, label: 'Спинорог', value: 'spinnerShark' },
                    { id: 52, label: 'Черноперая акула', value: 'blacktipShark' },
                  ]}
                  value={filterTotalOptionsFishing.fishType}
                  onChange={fishType =>
                    setFilterTotalOptionsFishing({
                      ...filterTotalOptionsFishing,
                      fishType,
                    })
                  }
                  paddingBottom={px(20)}
                />
                <div />
              </Division>
            </div>

            <div
              style={{
                height:
                  selectedItem?.eventType === profileTypes.OBJECT && type === LocationTypes.REST
                    ? 'auto'
                    : 0,
                overflow: 'hidden',
              }}
            >
              <div style={{ marginBottom: px() }}>
                <CheckboxFieldGroup
                  scrollDisable
                  title="Скидки. Акции"
                  id="discountsFilter"
                  items={[
                    { label: 'Скидки', value: 'discount' },
                    { label: 'Акции', value: 'promotion' },
                  ]}
                  value={filterTotalOptionsRest.discountsFilter}
                  onChange={discountsFilter =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      discountsFilter,
                    })
                  }
                />
              </div>
              <Division type={type} open>
                <CheckboxFieldGroup
                  scrollDisable
                  title="Объект"
                  id="watersideObject"
                  items={[
                    { label: 'Отель', value: 'hotel' },
                    { label: 'Коттедж', value: 'cottage' },
                    { label: 'Домик', value: 'house' },
                    { label: 'Эко - Домик', value: 'ecoHouse' },
                    { label: 'Беседка', value: 'alcove' },
                    { label: 'Сафари - тент,лодж,...', value: 'tent' },
                    { label: 'Баня,сауна,...', value: 'bath' },
                  ]}
                  value={filterTotalOptionsRest.objects}
                  onChange={objects =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      objects,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Ландшафт"
                  items={[
                    { label: 'Поле, равнина', value: 'field' },
                    { label: 'Редкие деревья', value: 'tree' },
                    { label: 'Лесопосадка', value: 'trees' },
                    { label: 'Лес', value: 'forest' },
                    { label: 'Газон', value: 'lawn' },
                    { label: 'Возвышенность', value: 'hill' },
                    { label: 'Низменность', value: 'lowland' },
                  ]}
                  value={filterTotalOptionsRest.landscape}
                  onChange={landscape =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      landscape,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Удобства в объекте"
                  items={[
                    { id: 1, label: 'С проживанием', value: 'accommodation' },
                    { id: 2, label: 'Отдых с детьми', value: 'children' },
                    { id: 3, label: 'С домашними животными', value: 'pets' },
                    { id: 4, label: 'Электричество', value: 'electricityInObject' },
                    { id: 5, label: 'Кондиционер', value: 'conditioner' },
                    { id: 6, label: 'Отопление', value: 'heating' },
                    {
                      id: 7,
                      label: 'Спальное место',
                      value: 'bed',
                    },
                    { id: 8, label: 'Мебель (минимум)', value: 'furniture' },
                    { id: 9, label: 'Постельное белье', value: 'bedSheets' },
                    { id: 10, label: 'Телевизор', value: 'tv' },
                    { id: 11, label: 'Электрическая плита', value: 'plate' },
                    { id: 12, label: 'Чайник', value: 'kettle' },
                    { id: 13, label: 'Туалет', value: 'toiletInObject' },
                    { id: 14, label: 'Водопровод', value: 'water' },
                    { id: 15, label: 'Душ', value: 'shower' },
                    { id: 16, label: 'Wi-Fi', value: 'wifiInObject' },
                    { id: 17, label: 'Видеонаблюдение', value: 'videoInObject' },
                    { id: 18, label: 'Охрана', value: 'guard' },
                    { id: 19, label: 'Уборка мусора', value: 'cleaning' },
                  ]}
                  value={filterTotalOptionsRest.conveniences}
                  onChange={conveniences =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      conveniences,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  title="Тип объекта"
                  items={[
                    { label: 'Открытый', value: 'opened' },
                    { label: 'Закрытый', value: 'closed' },
                    { label: 'Русская', value: 'russian' },
                    { label: 'Финская', value: 'fin' },
                    { label: 'Турецкая ', value: 'turkey' },
                    { label: 'Японская', value: 'japen' },
                    { label: 'Фитосауна', value: 'fito' },
                    { label: 'Римская', value: 'rome' },
                  ]}
                  value={filterTotalOptionsRest.objectType}
                  onChange={objectType =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      objectType,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Аквазона"
                  items={[{ label: 'Бассейн', value: 'pool' }]}
                  value={filterTotalOptionsRest.aquazone}
                  onChange={aquazone =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      aquazone,
                    })
                  }
                />
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  title="Для отдыха"
                  items={[
                    { label: 'Ароматы для парной', value: 'aroma' },
                    { label: 'Аудио-видео аппаратура', value: 'audioVideo' },
                    { label: 'Банные принадлежности', value: 'bathAccessories' },
                    { label: 'Бар', value: 'bar' },
                    { label: 'Бесплатный Wi-Fi', value: 'freeWiFi' },
                    { label: 'Веники', value: 'dust' },
                    { label: 'Камин', value: 'hearth' },
                    { label: 'Кондиционер', value: 'conditionerForRest' },
                    { label: 'Летняя веранда', value: 'summerHouse' },
                    { label: 'Мангал', value: 'grill' },
                    { label: 'Парковка', value: 'parkingForRest' },
                    { label: 'Со своей едой', value: 'yourFood' },
                    { label: 'Солярий', value: 'sunroom' },
                    { label: 'Бильярд', value: 'billiards' },
                    { label: 'Теннис', value: 'tennis' },
                    { label: 'Услуги банщика', value: 'rubber' },
                    { label: 'Настольные игры', value: 'boardgame' },
                  ]}
                  value={filterTotalOptionsRest.forRest}
                  onChange={forRest =>
                    setFilterTotalOptionsRest({
                      ...filterTotalOptionsRest,
                      forRest,
                    })
                  }
                />
                <div />
              </Division>
            </div>

            <div
              style={{
                height:
                  selectedItem?.eventType === profileTypes.OBJECT && type === LocationTypes.SERVICE
                    ? 'auto'
                    : 0,
                overflow: 'hidden',
              }}
            >
              <div style={{ marginBottom: px() }}>
                <CheckboxFieldGroup
                  scrollDisable
                  title="Скидки. Акции"
                  id="discountsFilter"
                  items={[
                    { label: 'Скидки', value: 'discount' },
                    { label: 'Акции', value: 'promotion' },
                  ]}
                  value={filterTotalOptionsService.discountsFilter}
                  onChange={discountsFilter =>
                    setFilterTotalOptionsService({
                      ...filterTotalOptionsService,
                      discountsFilter,
                    })
                  }
                />
              </div>
              <Division type={type} open>
                <CheckboxFieldGroup
                  scrollDisable
                  title="Услуги"
                  id="services"
                  items={[
                    { label: 'Прокат лодки', value: 'boat' },
                    { label: 'Со своей лодкой', value: 'myBoat' },
                    { label: 'Аренда кораблика', value: 'dinghy' },
                    { label: 'Со своим корабликом', value: 'myDinghy' },
                    { label: 'Аренда мата для рыбы', value: 'fishMat' },
                    { label: 'Аренда удилища', value: 'fishingRod' },
                    { label: 'Аренда спиннинга', value: 'spinning' },
                    { label: 'Аренда подсака', value: 'landingNet' },
                    { label: 'Садок', value: 'cage' },
                    { label: 'Аренда маркер. поплавка', value: 'float' },
                    { label: 'Инструктор', value: 'instructor' },
                    { label: 'Аренда мангала', value: 'grill' },
                    { label: 'Прикормка № 1', value: 'lure1' },
                    { label: 'Прикормка № 2', value: 'lure2' },
                    { label: 'Прикормка № 3', value: 'lure3' },
                    { label: 'Прикормка № 4', value: 'lure4' },
                    { label: 'Прикормка № 5', value: 'lure5' },
                    { label: 'Прикормка № 6', value: 'lure6' },
                    { label: 'Прикормка № 7', value: 'lure7' },
                  ]}
                  value={filterTotalOptionsService.services}
                  onChange={services =>
                    setFilterTotalOptionsService({
                      ...filterTotalOptionsService,
                      services,
                    })
                  }
                />
                <div />
              </Division>
            </div>

            <div className="search-menu-item-filter-items">
              {selectedItem?.eventType === 'guide' && (
                <CheckboxFieldGroup
                  scrollDisable
                  title="Стоимость"
                  items={[
                    { value: 2000, label: 'До 2000 р. за один час' },
                    { value: 3000, label: 'До 3000 р. за один час' },
                    { value: 5000, label: 'До 5000 р. за один час' },
                  ]}
                  value={filterTotalOptions.pricePerHour}
                  onChange={pricePerHour =>
                    setFilterTotalOptions({ ...filterTotalOptions, pricePerHour })
                  }
                />
              )}
              {selectedItem?.filters?.map(filter => (
                <CheckboxFieldGroup
                  scrollDisable
                  multiple
                  key={filter?.value}
                  title={filter?.title}
                  items={filter?.options}
                  value={filterTotalOptions[filter?.value]}
                  onChange={value =>
                    setFilterTotalOptions({ ...filterTotalOptions, [filter?.value]: value })
                  }
                />
              ))}
              <Button
                marginTop={0}
                borderRadius={0}
                height={60}
                onClick={() => {
                  setShowResults(true);
                  // handleNavigate();
                }}
                disabled={filtersCount === 0}
              >
                Применить
              </Button>
              <ScrollButtonsContainer>
                {((type === LocationTypes.FISHING && isFishing) ||
                  (type === LocationTypes.REST && isRest) ||
                  (type === LocationTypes.SERVICE && isService) ||
                  isCompetition ||
                  isGuide) && (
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
              </ScrollButtonsContainer>
            </div>
            <div />
          </div>
        </div>
      )}
      {showResults && (
        <>
          <div className="home-add-popup-container" style={{ height: px(60) }}>
            <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
              <div className="home-add-popup-content">
                <p className="absolute w-full text-center leading-[27px]" style={{ top: px(21) }}>
                  Результаты поиска
                </p>
                <div
                  aria-hidden
                  className="search-menu-item-preferences-close"
                  onClick={() => {
                    setShowResults(false);
                  }}
                >
                  <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              minHeight: `100dvh`,
              width: px(320),
              backgroundColor: 'rgba(11, 131, 254, 0.3)',
            }}
          >
            <section
              style={{
                position: 'relative',
                paddingTop: px(80),
                paddingBottom: px(20),
                zIndex: 5,
                minWidth: px(320),
                /* width: '100vw', */
              }}
            >
              <div className="container" style={{ width: '100%' }}>
                <div className="row events-cards-container show-all">
                  <EventsCards noAdvertising cards={resultsListItems} />
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
};
