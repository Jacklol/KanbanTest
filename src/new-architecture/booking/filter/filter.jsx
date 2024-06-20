import bgBlue from '@assets/images/bg-blue.jpg';
import _ from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Switch, TariffCard } from '../../../components';
import { TypesIcon } from '../../../types/TypesIcon';
import { Dropdown, Icon } from '../../shared';
import { px } from '../../utils';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';
import { IconButton } from './components';

const LocationTypes = {
  FISHING: 'FISHING',
  REST: 'REST',
  SERVICE: 'SERVICE',
};

const IconsType = {
  SHORE: {
    icon: (
      <Icon type={TypesIcon.SHORE} width={px(30.31)} height={px(28.63)} viewBox="0 0 30.31 28.63" />
    ),
    type: [LocationTypes.FISHING],
    conditions: [
      'winterFromIce',
      'free',
      'cottage',
      'bath',
      'safari',
      'house',
      'ecoHouse',
      'trailer',
      'alcove',
      'tent',
      'winter',
    ],
    conditionsInclude: [],
  },

  CANOPY: {
    icon: (
      <Icon
        type={TypesIcon.CANOPY}
        width={px(34.01)}
        height={px(26.71)}
        viewBox="0 0 34.01 26.71"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer', 'alcove', 'tent'],
    conditionsInclude: [],
  },
  HOUSEOBJECT: {
    icon: (
      <Icon
        type={TypesIcon.HOUSEOBJECT}
        width={px(26.6)}
        height={px(29.89)}
        viewBox="0 0 26.6 29.89"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['house', 'ecoHouse', 'trailer'],
    conditionsInclude: ['cottage', 'bath', 'safari'],
  },
  ALCOVE: {
    icon: (
      <Icon
        type={TypesIcon.ALCOVE}
        width={px(34.01)}
        height={px(26.69)}
        viewBox="0 0 34.01 26.69"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['alcove'],
    conditionsInclude: ['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer'],
  },
  FREEZONEICON: {
    icon: <Icon type={TypesIcon.FREEZONEICON} width={px(29)} height={px(28)} viewBox="0 0 29 28" />,
    type: [LocationTypes.FISHING],
    conditions: ['free'],
    conditionsInclude: [],
    label: 'free_zone',
  },
  COTTAGEICON: {
    icon: (
      <Icon
        type={TypesIcon.COTTAGEICON}
        width={px(47.54)}
        height={px(26.71)}
        viewBox="0 0 47.54 26.71"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['cottage'],
    conditionsInclude: ['free'],
  },
  AWNINGICON: {
    icon: (
      <Icon type={TypesIcon.AWNINGICON} width={px(31)} height={px(25.68)} viewBox="0 0 31 25.68" />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['safari', 'tent'],
    conditionsInclude: ['cottage', 'bath'],
  },
  BATHICON: {
    icon: (
      <Icon
        type={TypesIcon.BATHICON}
        width={px(35.94)}
        height={px(32.92)}
        viewBox="0 0 35.94 32.92"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['bath', 'cottage'],
    conditionsInclude: [],
  },
  HOTELICON: {
    icon: (
      <Icon
        type={TypesIcon.HOTELICON}
        width={px(34.26)}
        height={px(29.45)}
        viewBox="0 0 34.26 29.45"
      />
    ),
    type: [LocationTypes.REST],
    conditions: ['hotel'],
    conditionsInclude: [],
  },
  BOATICON: {
    icon: (
      <Icon
        type={TypesIcon.BOATICON}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['boat', 'myBoat'],
    conditionsInclude: [],
  },
  SHIPICON: {
    icon: (
      <Icon
        type={TypesIcon.SHIPICON}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['dinghy', 'myDinghy'],
    conditionsInclude: [],
  },
  FISHMATICON: {
    icon: (
      <Icon
        type={TypesIcon.FISHMATICON}
        width={px(27.95)}
        height={px(18.49)}
        viewBox="0 0 27.95 18.49"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['fishMat'],
    conditionsInclude: [],
  },
  FISHINGRODICON: {
    icon: (
      <Icon
        type={TypesIcon.FISHINGRODICON}
        width={px(33.72)}
        height={px(23.67)}
        viewBox="0 0 33.72 23.67"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['fishingRod'],
    conditionsInclude: [],
  },
  SPINNINGICON: {
    icon: (
      <Icon
        type={TypesIcon.SPINNINGICON}
        width={px(29.05)}
        height={px(30.99)}
        viewBox="0 0 29.05 30.99"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['spinning'],
    conditionsInclude: [],
  },
  LANDINGNETICON: {
    icon: (
      <Icon
        type={TypesIcon.LANDINGNETICON}
        width={px(31.95)}
        height={px(24.73)}
        viewBox="5.7 2.8 31.95 24.73"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['landingNet'],
    conditionsInclude: [],
  },
  CAGEICON: {
    icon: (
      <Icon
        type={TypesIcon.CAGEICON}
        width={px(35.54)}
        height={px(22.4)}
        viewBox="0 0 35.54 22.4"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['cage'],
    conditionsInclude: [],
  },
  FLOATICON: {
    icon: (
      <Icon
        type={TypesIcon.FLOATICON}
        width={px(32.3)}
        height={px(30.98)}
        viewBox="0 0 32.3 30.98"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['float'],
    conditionsInclude: [],
  },
  INSTRUCTORICON: {
    icon: (
      <Icon
        type={TypesIcon.INSTRUCTORICON}
        width={px(34.07)}
        height={px(23.53)}
        viewBox="0 0 34.07 23.53"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['instructor'],
    conditionsInclude: [],
  },
  GRILLICON: {
    icon: (
      <Icon
        type={TypesIcon.GRILLICON}
        width={px(30.31)}
        height={px(31.8)}
        viewBox="0 0 30.31 31.8"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['grill'],
    conditionsInclude: [],
  },
  LUREICON: {
    icon: <Icon type={TypesIcon.LUREICON} width={px(27)} height={px(24)} viewBox="0 0 27 24" />,
    type: [LocationTypes.SERVICE],
    conditions: ['lure1', 'lure2', 'lure3', 'lure4', 'lure5', 'lure6', 'lure7'],
    conditionsInclude: [],
  },
  ICEICON: {
    icon: (
      <Icon
        type={TypesIcon.ICEICON}
        width={px(29.25)}
        height={px(31.02)}
        viewBox="0 0 29.25 31.02"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['winterFromIce', 'winter'],
    conditionsInclude: [],
    label: 'winter_from_ice',
  },
};

const TarifPriceType = {
  DAY: 'ДЕНЬ',
  TWHOUR: 'СУТКИ',
  NIGHT: 'НОЧЬ',
};

export const Filter = () => {
  const {
    setData: setBooking,
    data: { locations, object, dropdownSelected },
  } = useBooking();
  const navigate = useNavigate();
  const [activeFilters, setActiveFilters] = useState([]);
  const [seletedTarif, setSeletedTarif] = useState({});
  const [counterGuests, setCounterGuests] = useState(1);
  const [counterHelpers, setCounterHelpers] = useState(0);
  const [caughtReleaseChecked, setCaughtReleaseChecked] = useState(false);
  const [isCatchRate, setIsCatchRate] = useState(false);
  const [instCatchRate, setInstCatchRate] = useState(false);

  const resetAllCheckboxeds = () => {
    setCaughtReleaseChecked(false);
    setIsCatchRate(false);
    setInstCatchRate(false);
  };

  const isTarifSelected = useMemo(
    () => caughtReleaseChecked || isCatchRate || instCatchRate,
    [caughtReleaseChecked, isCatchRate, instCatchRate],
  );

  const buttonIsActive = useMemo(() => {
    console.log('seletedTarif?.id', seletedTarif?.id);
    console.log('activeFilters', activeFilters);
    console.log('activeFilters', isTarifSelected);
    return seletedTarif?.id && activeFilters.length > 0 && isTarifSelected;
  }, [seletedTarif, activeFilters, isTarifSelected]);

  useEffect(() => {
    if (!dropdownSelected) {
      setBooking({ dropdownSelected: Number(localStorage.getItem('selectedCocationsId')) || 0 });
    }
  }, [dropdownSelected]);

  useEffect(() => {
    if (dropdownSelected) {
      localStorage.setItem('selectedCocationsId', dropdownSelected);
    }
  }, [dropdownSelected]);

  const selectedLocations = useMemo(
    () => locations?.find(item => item.id === dropdownSelected),
    [locations],
  );

  const allRates = useMemo(
    () => selectedLocations?.prices.flatMap(({ rates }) => rates),
    [locations, selectedLocations],
  );

  const selectedRates = useMemo(
    () => allRates?.filter(rate => rate.type === seletedTarif.type),
    [seletedTarif, allRates],
  );

  const tarifCarts = useMemo(() => {
    let minCostDayObject;
    let minCostNightObject;
    let minCostTwhourObject;

    if (allRates) {
      const getMinCostObject = type => {
        const filteredFromType = allRates.filter(rate => rate.type === type);

        const priceСalculated = filteredFromType.map(item => {
          const { cost, withNormValue, withoutNormValue, caughtValue, helpValue, customRates } =
            item ?? {};
          const customRatesValue = customRates?.flatMap(({ value }) => value);
          const priceArray = [
            withNormValue ? withNormValue * 1 : 0,
            withoutNormValue ? withoutNormValue * 1 : 0,
            caughtValue ? caughtValue * 1 : 0,
            helpValue ? helpValue * 1 : 0,
            Math.min(...customRatesValue),
          ];

          // eslint-disable-next-line no-param-reassign
          item.price = cost * 1 + Math.min(...priceArray);
          return item;
        });

        return priceСalculated.reduce(
          (min, item) => (item.price < min.price && item.price > 0 ? item : min),
          {
            price: Number.POSITIVE_INFINITY,
          },
        );
      };

      minCostDayObject = getMinCostObject('DAY');
      minCostDayObject.priceType = TarifPriceType[minCostDayObject.type];
      minCostTwhourObject = getMinCostObject('TWHOUR');
      minCostTwhourObject.priceType = TarifPriceType[minCostTwhourObject.type];
      minCostNightObject = getMinCostObject('NIGHT');
      minCostNightObject.priceType = TarifPriceType[minCostNightObject.type];
    }

    return [minCostDayObject, minCostTwhourObject, minCostNightObject];
  }, [allRates, selectedRates]);

  const icons = useMemo(() => {
    const allSections = selectedLocations?.prices.flatMap(({ sections }) => sections);
    const allPlace = allSections?.flatMap(({ place }) => place);
    const allServices = allSections?.flatMap(({ services }) => services);
    const allObjects = allSections?.flatMap(({ objects }) => objects);
    const allDirection = allSections?.flatMap(({ direction }) => direction);
    const allPlaceNames = allPlace?.flatMap(({ name }) => name);

    const conditions = [
      ...(allObjects ?? []),
      ...(allPlaceNames ?? []),
      ...(allDirection ?? []),
      ...(allServices ?? []),
    ];

    const foundElementType = type => !!allSections?.some(el => el.type.includes(type));

    const isFound = arrayConditions => {
      if (conditions.length > 0) {
        const foundConditions = arrayConditions.some(condition => conditions.includes(condition));

        return !!foundConditions;
      }

      return false;
    };

    const isActive = (type, conditionsArray, includesConditionArray = []) => {
      if (includesConditionArray.length <= 0) {
        return isFound(conditionsArray);
      }

      if (includesConditionArray.length > 0) {
        return isFound(conditionsArray) && !isFound(includesConditionArray);
      }

      return false;
    };

    const iconsTypeToArray = Object.entries(IconsType).map(([key, value]) => ({ key, ...value }));

    return iconsTypeToArray.map(item => ({
      key: item.key,
      iconJsx: IconsType[item.key].icon,
      active: isActive(
        IconsType[item.key].type,
        IconsType[item.key].conditions,
        IconsType[item.key].conditionsInclude,
      ),
      visible: foundElementType(IconsType[item.key].type),
      filterType: '',
    }));
  }, [selectedRates]);

  return (
    <main>
      <Header
        showHeaderTitle
        showLeftBackButton
        backHandler={() => {
          navigate(`/booking/${object?.id}`);
        }}
      />
      <div
        style={{
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          minHeight: px(568),
          backgroundSize: '100%',
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        <div
          className="flex justify-center"
          style={{
            paddingTop: px(29),
          }}
        >
          <div className="flex justify-center">
            <div style={{ width: px(30) }}>
              <Icon
                style={{
                  opacity: '50%',
                }}
                type={TypesIcon.SETTINGSBOOKING}
                width={px(20)}
                height={px(19)}
                viewBox="0 0 20 19"
              />
            </div>
            <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Фильтр</h4>
          </div>
        </div>
        <div
          style={{
            marginBottom: px(20),
          }}
        >
          {/* TODO: add promoaction */}
          <Dropdown
            light
            items={locations?.map(({ name: label, id: value }) => ({
              label,
              value,
            }))}
            value={dropdownSelected ?? {}}
            onChange={value => {
              setBooking({ dropdownSelected: value });
            }}
          />
        </div>
        <div
          style={{
            marginBottom: px(20),
          }}
        >
          <Swiper spaceBetween={8} slidesPerView={6}>
            {icons
              ?.filter(icon => icon.visible === true)
              .sort((a, b) => {
                if (a.active && (a.label === 'winter_from_ice' || a.label === 'free_zone')) {
                  return -1;
                }
                if (a.active && (b.label === 'winter_from_ice' || b.label === 'free_zone')) {
                  return 1;
                }
                if (a.active && !b.active) {
                  return -1;
                }
                if (!a.active && b.active) {
                  return 1;
                }
                return 0;
              })
              .map(icon => (
                <div key={icon?.key ?? Math.random()}>
                  <SwiperSlide key={icon?.key ?? Math.random()}>
                    <IconButton
                      active={seletedTarif?.id}
                      icon={icon}
                      clickHandler={checked => {
                        console.log('checked', checked);

                        if (!checked) {
                          activeFilters.push(icon?.key);
                        }

                        if (checked) {
                          activeFilters.splice(activeFilters.indexOf(icon?.key), 1);
                        }
                        console.log('activeFilters set', activeFilters);

                        setActiveFilters(activeFilters);
                      }}
                    />
                  </SwiperSlide>
                </div>
              ))}
          </Swiper>
        </div>
        <div style={{ marginBottom: px(36) }}>
          <div
            className="flex items-center justify-center"
            style={{ gap: px(10), height: px(150) }}
          >
            {tarifCarts.map(tariff => {
              const { price, periodStart, periodEnd, priceType, disabled, id } = tariff ?? {};

              return (
                <div key={id ?? Math.random()}>
                  <TariffCard
                    handler={() => {
                      setSeletedTarif(tariff);
                      console.log('tariff in TariffCard', tariff);
                    }}
                    checked={seletedTarif?.id === tariff?.id}
                    key={priceType}
                    price={counterGuests ? price * counterGuests : price}
                    startTime={periodStart}
                    endTime={periodEnd}
                    typeTime={priceType}
                    disabled={price ? disabled : false}
                    bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
                    priceColor="#0A84FE"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {seletedTarif?.id && (
          <div>
            <div
              className="flex flex-row justify-between"
              style={{
                marginBottom: px(31),
              }}
            >
              <div className="flex items-center">
                <p
                  className="font-normal opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                >
                  Гостей
                </p>
              </div>

              <div className="flex flex-row">
                <button
                  className="font-light"
                  type="button"
                  style={{
                    color: 'white',
                    fontSize: px(50),
                  }}
                  onClick={() => {
                    if (counterGuests > 1) {
                      setCounterGuests(counterGuests - 1);
                    }
                  }}
                >
                  <Icon
                    type={TypesIcon.MINUSBUTTON}
                    viewBox="0 0 31 31"
                    width={px(31)}
                    height={px(31)}
                  />
                </button>
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: px(31),
                    height: px(31),
                  }}
                >
                  <span
                    style={{
                      color: '#0A84FE',
                      fontSize: px(15),
                      lineHeight: px(38),
                    }}
                  >
                    {counterGuests}
                  </span>
                </div>
                <button
                  className="font-light"
                  type="button"
                  style={{
                    color: 'white',
                    fontSize: px(32),
                  }}
                  onClick={() => {
                    setCounterGuests(counterGuests + 1);
                  }}
                >
                  <Icon
                    type={TypesIcon.PLUSBUTTON}
                    viewBox="0 0 31 31"
                    width={px(31)}
                    height={px(31)}
                  />
                </button>
              </div>
            </div>

            {caughtReleaseChecked && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    Помощников
                  </p>
                </div>
                <div className="flex flex-row">
                  <button
                    className="font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(50),
                    }}
                    onClick={() => {
                      if (counterHelpers > 0) {
                        setCounterHelpers(counterHelpers - 1);
                      }
                    }}
                  >
                    <Icon
                      type={TypesIcon.MINUSBUTTON}
                      viewBox="0 0 31 31"
                      width={px(31)}
                      height={px(31)}
                    />
                  </button>
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: px(31),
                      height: px(31),
                    }}
                  >
                    <span
                      style={{
                        color: '#0A84FE',
                        fontSize: px(15),
                        lineHeight: px(38),
                      }}
                    >
                      {counterHelpers}
                    </span>
                  </div>
                  <button
                    className="font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                    }}
                    onClick={() => {
                      if (counterHelpers < 2) {
                        setCounterHelpers(counterHelpers + 1);
                      }
                    }}
                  >
                    <Icon
                      type={TypesIcon.PLUSBUTTON}
                      viewBox="0 0 31 31"
                      width={px(31)}
                      height={px(31)}
                    />
                  </button>
                </div>
              </div>
            )}

            {seletedTarif?.isCaught && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    Поймал - отпусти
                  </p>
                </div>
                <div className="flex flex-row">
                  <Link
                    to="/"
                    className="flex items-center justify-center font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                      width: px(50),
                      height: px(50),
                    }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      viewBox="0 0 26.47 16.87"
                      width={px(26.47)}
                      height={px(16.87)}
                    />
                  </Link>
                  <div className="flex items-center justify-center">
                    <Switch
                      toggle={caughtReleaseChecked}
                      setToggle={() => {
                        resetAllCheckboxeds();
                        setCaughtReleaseChecked(!caughtReleaseChecked);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
            {seletedTarif.isWithoutNorm && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    Без нормы вылова
                  </p>
                </div>
                <div className="flex flex-row">
                  <Link
                    to="/"
                    className="flex items-center justify-center font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                      width: px(50),
                      height: px(50),
                    }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      viewBox="0 0 26.47 16.87"
                      width={px(26.47)}
                      height={px(16.87)}
                    />
                  </Link>
                  <div className="flex items-center justify-center">
                    <Switch
                      toggle={instCatchRate}
                      setToggle={() => {
                        resetAllCheckboxeds();
                        setInstCatchRate(!instCatchRate);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {seletedTarif.isWithNorm && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    С нормой вылова
                  </p>
                </div>
                <div className="flex flex-row">
                  <Link
                    to="/"
                    className="flex items-center justify-center font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                      width: px(50),
                      height: px(50),
                    }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      viewBox="0 0 26.47 16.87"
                      width={px(26.47)}
                      height={px(16.87)}
                    />
                  </Link>
                  <div className="flex items-center justify-center">
                    <Switch
                      toggle={isCatchRate}
                      setToggle={() => {
                        resetAllCheckboxeds();
                        setIsCatchRate(!isCatchRate);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              disabled={buttonIsActive}
              style={{
                width: px(290),
                height: px(60),
                backgroundColor: '#0A84FE',
                color: 'white',
                marginBottom: px(15),
                fontSize: px(20),
                opacity: buttonIsActive ? '100%' : '50%',
              }}
              type="button"
              onClick={() => {
                console.log('text', 'click');
              }}
            >
              Применить
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
export default Filter;
