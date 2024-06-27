import { debounce } from 'lodash';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { locationEvent } from '../actions/event';
import { getCompetitions, getFishingObjects, getGuides } from '../actions/filters/thunks';
import { px } from '../constants/Px';
import usePosition from '../hooks/usePosition';
import { Division } from '../new-architecture/profile/offers/components/fishing-menu/components/sector-form/components';
import { BackButton, CircleButton, Icon } from '../new-architecture/shared';
import { CheckboxFieldGroup } from '../new-architecture/shared/checkbox-field-group';
import { cardsSelector } from '../selectors/event';
import {
  filterCompetitionsSelector,
  filterFishingSelector,
  filterGuidesSelector,
} from '../selectors/filters';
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
  const filterCompetitions = useSelector(filterCompetitionsSelector);
  const filteGuides = useSelector(filterGuidesSelector);
  const filterFishing = useSelector(filterFishingSelector);

  const [division1, setDivision1] = useState(false);
  const [division2, setDivision2] = useState(false);
  const [division3, setDivision3] = useState(false);

  const getDefaultStateMappingObject = () => ({
    type: 'FISHING',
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

  const [filterTotalOptions, setFilterTotalOptions] = useState(
    selectedItem?.eventType === 'guide'
      ? getDefaultStateMappingGuide
      : selectedItem?.eventType === 'competition'
        ? getDefaultStateMapping
        : getDefaultStateMappingObject,
  );
  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [type, setType] = useState();

  useEffect(() => {
    setFilterTotalOptions({
      ...filterTotalOptions,

      latitude: position && position?.latitude?.toString(),
      longitude: position && position?.longitude?.toString(),
    });
  }, [position]);

  const setFilerData = useCallback(
    debounce(
      () =>
        setFilterTotalOptions(prevState => {
          dispatch(
            selectedItem?.eventType === 'guide'
              ? getGuides({ data: prevState })
              : selectedItem?.eventType === 'competition'
                ? getCompetitions({ data: prevState })
                : getFishingObjects({
                    data: {
                      ...prevState,
                      place: prevState.place.map(p => ({ name: p })),
                      conveniences: prevState.conveniences.map(p => ({ name: p })),
                    },
                  }),
          );
          return prevState;
        }),
      100,
    ),
    [],
  );

  useEffect(() => {
    async function effect() {
      const result = await dispatch(
        selectedItem?.eventType === 'guide'
          ? getGuides({ data: filterTotalOptions })
          : selectedItem?.eventType === 'competition'
            ? getCompetitions({ data: filterTotalOptions })
            : getFishingObjects({
                data: {
                  ...filterTotalOptions,
                  place: filterTotalOptions.place.map(p => ({ name: p })),
                  conveniences: filterTotalOptions.conveniences.map(p => ({ name: p })),
                },
              }),
      );
      setIsLoaded(true);
    }
    effect();
  }, []);

  useEffect(() => {
    setFilerData();
    setResultsListItems(
      selectedItem?.eventType === 'guide'
        ? filteGuides
        : selectedItem?.eventType === 'competition'
          ? filterCompetitions
          : filterFishing,
    );
  }, [filterTotalOptions]);
  const filtersCount = useMemo(
    () =>
      isLoaded
        ? selectedItem?.eventType === 'guide'
          ? filteGuides?.length
          : selectedItem?.eventType === 'competition'
            ? filterCompetitions?.length
            : filterFishing?.length
        : 0,
    [isLoaded, filterCompetitions, filteGuides, filterFishing],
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

  console.log('filterFishing', filterFishing);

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
              onChange={distance =>
                setFilterTotalOptions({
                  ...filterTotalOptions,
                  distance,
                })
              }
            />
          </div>

          {selectedItem?.eventType === 'object' && (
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
          )}

          {selectedItem?.eventType === 'object' && (
            <>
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
                  multiple
                  title="Ландшафт"
                  items={[
                    { label: 'FREE ZONE', value: 'free' },
                    { label: 'ЗИМНЯЯ СО ЛЬДА', value: 'winterFromIce' },
                    { label: 'Мостик', value: 'bridge' },
                    { label: 'Понтон', value: 'pontoon' },
                    { label: 'Английский', value: 'english' },
                    { label: 'Дикий берег', value: 'wild' },
                  ]}
                  value={filterTotalOptions.place}
                  onChange={place =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      place,
                    })
                  }
                />
                <CheckboxFieldGroup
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
                  value={filterTotalOptions.landscape}
                  onChange={landscape =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      landscape,
                    })
                  }
                />
                <CheckboxFieldGroup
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
                  value={filterTotalOptions.conditions}
                  onChange={conditions =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      conditions,
                    })
                  }
                  paddingBottom={px(20)}
                />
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
                  value={filterTotalOptions.objects}
                  onChange={objects =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      objects,
                    })
                  }
                />
                <CheckboxFieldGroup
                  multiple
                  title="Тип объекта"
                  items={[
                    { label: 'Открытый', value: 'opened' },
                    { label: 'Закрытый', value: 'closed' },
                  ]}
                  /* value={watersideObject}
                  onChange={watersideObject => setSectorFields({ watersideObject })} */
                />
                <CheckboxFieldGroup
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
                  value={filterTotalOptions.conveniences}
                  onChange={conveniences =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      conveniences,
                    })
                  }
                />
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
                  title="Рыбалка"
                  items={[
                    { id: 1, label: 'Спортивная', value: 'sport' },
                    { id: 2, label: 'Любительская', value: 'love' },
                  ]}
                  radio
                  value={filterTotalOptions.fishingType}
                  onChange={fishingType =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      fishingType,
                    })
                  }
                  /* value={fishing}
                  onChange={fishing => setSectorFields({ fishing })} */
                />
                <CheckboxFieldGroup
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
                  value={filterTotalOptions.discipline}
                  onChange={discipline =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      discipline,
                    })
                  }
                />
                <CheckboxFieldGroup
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
                  value={filterTotalOptions.direction}
                  onChange={direction =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      direction,
                    })
                  }
                />
                <CheckboxFieldGroup
                  title="Доп. условия"
                  multiple
                  items={[
                    { id: 1, label: 'Использовать кораблик', value: 'boat' },
                    { id: 2, label: 'Со своей лодкой', value: 'yourBoat' },
                    { id: 3, label: 'Со своей палаткой', value: 'yourTent' },
                  ]}
                  value={filterTotalOptions.additionalConditions}
                  onChange={additionalConditions =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      additionalConditions,
                    })
                  }
                />
                <CheckboxFieldGroup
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
                  value={filterTotalOptions.fishType}
                  onChange={fishType =>
                    setFilterTotalOptions({
                      ...filterTotalOptions,
                      fishType,
                    })
                  }
                  paddingBottom={px(20)}
                />
              </Division>
            </>
          )}

          <div className="search-menu-item-filter-items">
            {selectedItem?.eventType === 'guide' && (
              <CheckboxFieldGroup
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
