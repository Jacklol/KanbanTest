import bgBlue from '@assets/images/bg-blue.jpg';
import React, { useLayoutEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';

import { ClosePopupLine } from '../../../assets/svgs/close-popup-line';
import { Checkbox } from '../../../components/checkbox';
import { TypesIcon } from '../../../types/TypesIcon';
import { Sector } from '../../profile/offers/components/fishing-menu/components';
import { mapSectorToFields } from '../../profile/offers/helpers/sector.helpers';
import { CircleButton, Icon, ScrollButtonsContainer } from '../../shared';
import { DraggableModal } from '../../shared/modal';
import { px } from '../../utils';
import { IconsType, LocationTypes } from '../constants/types';
import { useBooking } from '../hooks';
import { Calendar } from '../shared/calendar';
import { Header } from '../shared/header';

const SORT_TYPES = {
  DEFAULT: { label: 'По умолчанию', value: 'default' },
  PRICE: { label: 'По цене', value: 'price' },
  CONSISTENTLY: { label: 'Последовательно', value: 'consistently' },
  DISCOUNTS: { label: 'Сначала акции', value: 'discounts' },
};

const isFound = (sectorConditions, arrayConditions) => {
  if (sectorConditions.length > 0) {
    const foundConditions = arrayConditions.some(condition => sectorConditions.includes(condition));

    return !!foundConditions;
  }

  return false;
};

export const SectorSelection = () => {
  const {
    setData: setBooking,
    data: { locations, object, filterData, selectedSections, selectedLocationId },
  } = useBooking();

  const [isObjectSearch, setIsObjectSearch] = useState(false);
  const [sortShow, setSortShow] = useState(false);
  const [selectedSectorId, setSelectedSectorId] = useState(0);
  const [sortSelectedValue, setSortSelectedValue] = useState(SORT_TYPES.DEFAULT);
  const [calendarData, setCalendarData] = useState(false);
  const [isHorisontalSectorView, setIsHorisontalSectorView] = useState(false);
  const navigate = useNavigate();

  console.log('calendarData', calendarData);
  console.log('filterData', filterData);

  useLayoutEffect(() => {
    if (!filterData && !selectedSections && !selectedLocationId) {
      setBooking({
        filterData: JSON.parse(localStorage.getItem('filter_data')),
        selectedSections: JSON.parse(localStorage.getItem('selected_sections')),
        selectedLocationId: Number(localStorage.getItem('selected_location_id')),
      });
    }
  }, [locations]);

  useLayoutEffect(() => {
    if (filterData && selectedSections && selectedLocationId) {
      localStorage.setItem('filter_data', JSON.stringify(filterData));
      localStorage.setItem('selected_sections', JSON.stringify(selectedSections));
      localStorage.setItem('selected_location_id', Number(selectedLocationId));
    }
  }, [filterData, selectedSections, selectedLocationId]);

  const isShowCalendar = useMemo(() => {
    if (!isObjectSearch) {
      return true;
    }

    return !!isObjectSearch && selectedSectorId;
  }, [isObjectSearch, selectedSectorId]);

  const isShowSectors = useMemo(() => {
    if (isObjectSearch) {
      return true;
    }

    return !isObjectSearch && calendarData;
  }, [isObjectSearch, selectedSectorId, calendarData]);

  const resetSelectedData = () => {
    setSelectedSectorId(0);
    setCalendarData(false);
  };

  const locationSelected = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId],
  );

  const filteredSectors = useMemo(() => {
    const sectors = [];

    if (filterData?.activeFilters) {
      /**
       * Found for condition's
       */
      // eslint-disable-next-line no-restricted-syntax
      for (const element of filterData.activeFilters) {
        const { conditions, conditionsUnInclude } = IconsType[element];

        // eslint-disable-next-line no-restricted-syntax
        for (const section of selectedSections) {
          const allPlace = section.place;
          const allPlaceNames = allPlace?.flatMap(({ name }) => name);

          const sectorConditions = [
            ...(section.objects ?? []),
            ...(allPlaceNames ?? []),
            ...(section.direction ?? []),
            ...(section.services ?? []),
          ];

          const sectorFound =
            conditionsUnInclude.length > 0
              ? isFound(sectorConditions, conditions)
              : isFound(sectorConditions, conditions) &&
                !isFound(sectorConditions, conditionsUnInclude);

          if (sectorFound) {
            const selectedPriceData = locationSelected?.prices
              .find(item => item.id === section.priceId)
              ?.rates?.find(item => item.type === filterData?.seletedTariff?.type);

            /**
             * AddPrice
             */

            let price;

            const counterGuestsValue =
              locationSelected?.type === LocationTypes.FISHING ? filterData?.counterGuests : 1;

            if (filterData?.configTariff?.custumTarifData?.checked) {
              price =
                Number(selectedPriceData?.cost) + Number(selectedPriceData?.customRates?.value);
            }

            if (filterData?.configTariff?.withoutNorm) {
              price = Number(selectedPriceData?.cost) + Number(selectedPriceData?.withoutNormValue);
            }

            if (filterData?.configTariff?.withNormValue) {
              price = Number(selectedPriceData?.cost) + Number(selectedPriceData?.withNorm);
            }

            if (filterData?.configTariff?.isCaughtValue) {
              price = Number(selectedPriceData?.cost) + Number(selectedPriceData?.caughtValue);
            }

            if (!sectors?.find(item => item.id === section.id)) {
              const sectionFormated = mapSectorToFields(section, locations, selectedLocationId);
              sectionFormated.price = price * counterGuestsValue;

              sectors.push(sectionFormated);
            }
          }
        }
      }
    }

    /**
     * SORT:
     * id
     * price
     * number where place:['free'] first
     * discount
     */
    if (sortSelectedValue === SORT_TYPES.DEFAULT.value) {
      return sectors.sort((a, b) => a.id - b.id);
    }

    if (sortSelectedValue === SORT_TYPES.PRICE.value) {
      return sectors.sort((a, b) => a.price - b.price);
    }

    if (sortSelectedValue === SORT_TYPES.CONSISTENTLY.value) {
      return sectors.sort((a, b) => {
        if (a.place.includes('free') && !b.place.includes('free')) {
          return -1;
        }
        if (!a.place.includes('free') && b.place.includes('free')) {
          return 1;
        }
        return a.number - b.number;
      });
    }

    if (sortSelectedValue === SORT_TYPES.DISCOUNTS.value) {
      return sectors.sort((a, b) => {
        if (a.promotion === 0 && b.promotion !== 0) {
          return 1;
        }
        if (a.promotion !== 0 && b.promotion === 0) {
          return -1;
        }
        return a.promotion - b.promotion;
      });
    }

    return sectors;
  }, [selectedSections, filterData, sortSelectedValue, locationSelected]);

  return (
    <main>
      <DraggableModal
        isShowClosePopupLine={false}
        onClose={() => {
          navigate(`/booking/${object?.id}/filter`);
        }}
      >
        <div>
          <ClosePopupLine
            style={{
              paddingTop: px(10),
              paddingBottom: px(0),
              height: px(0),
            }}
          />
          <Header
            topMargin={0}
            showHeaderTitle
            showLeftBackButton={false}
            showCrossButton={false}
            rightChildElement={false}
            backHandler={() => {
              navigate(`/booking/${object?.id}/filter`);
            }}
          />
          <div
            style={{
              height: '100dvh',
              paddingRight: px(15),
              paddingBottom: px(15),
              paddingLeft: px(15),
              backgroundImage: `url(${bgBlue})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100% auto',
              backgroundPosition: 'center top',
              backgroundAttachment: 'fixed',
            }}
          >
            <div
              className="flex justify-between"
              style={{
                paddingTop: px(10),
                paddingBottom: px(10),
              }}
            >
              <button
                className="flex items-center justify-center"
                type="button"
                onClick={() => {
                  setIsObjectSearch(false);
                  resetSelectedData();
                }}
                style={{
                  width: px(45),
                  height: px(45),
                  opacity: isObjectSearch ? '50%' : '100%',
                }}
              >
                <Icon
                  type={TypesIcon.CALENDARSELECTED}
                  viewBox="0 0 25 27.5"
                  width={px(25)}
                  height={px(27.5)}
                />
              </button>
              <button
                className="relative flex items-center justify-center"
                type="button"
                onClick={() => {
                  setIsObjectSearch(true);
                  resetSelectedData();
                }}
                style={{
                  width: px(45),
                  height: px(45),
                  opacity: isObjectSearch ? '100%' : '50%',
                }}
              >
                {/* TODO: icon changed when type changed */}
                <Icon
                  type={TypesIcon.SHORE}
                  viewBox="0 0 30.31 28.63"
                  width={px(30.31)}
                  height={px(28.63)}
                />
                <div
                  className="absolute"
                  style={{
                    right: px(-6),
                    top: 0,
                  }}
                >
                  <Icon
                    type={TypesIcon.CIRCLEPLUS}
                    viewBox="0 0 23 23"
                    width={px(23)}
                    height={px(23)}
                  />
                </div>
              </button>
              <Link
                className="flex items-center justify-center"
                type="button"
                to={`/booking/${object?.id}/filter`}
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.SETTINGSBOOKING}
                  width={px(20)}
                  height={px(19)}
                  viewBox="0 0 20 19"
                />
              </Link>
              <Link
                className="flex items-center justify-center"
                onClick={() => {}}
                to="/booking/hints"
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.SEVENLITE}
                  width={px(43)}
                  height={px(36)}
                  viewBox="0 0 43 36"
                />
              </Link>
              <button
                className="flex items-center justify-center"
                type="button"
                onClick={() => {
                  setSortShow(true);
                }}
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.BIGSORTWHITE}
                  width={px(24)}
                  height={px(23.61)}
                  viewBox="0 0 24 23.61"
                />
              </button>
            </div>

            <div className="flex flex-col">
              {isShowCalendar && (
                <div
                  style={{
                    paddingTop: px(24),
                    paddingRight: px(23 - 15),
                    paddingBottom: px(5),
                    paddingLeft: px(23 - 15),
                    order: isObjectSearch ? 1 : 0,
                  }}
                >
                  <Calendar
                    startTime={filterData?.seletedTariff?.periodStart}
                    endTime={filterData?.seletedTariff?.periodEnd}
                    onChange={value => {
                      setCalendarData(value);
                    }}
                    horizontal={!isObjectSearch}
                    multiple={filterData?.seletedTariff?.type === 'TWHOUR'}
                  />
                </div>
              )}
              {isShowSectors && (
                <>
                  {isHorisontalSectorView && (
                    <div
                      style={{
                        order: isObjectSearch ? 0 : 1,
                      }}
                    >
                      <Swiper spaceBetween={3} slidesPerView={3}>
                        {filteredSectors.map(item => (
                          <SwiperSlide key={item?.id}>
                            <div
                              // key={item?.id}
                              style={{
                                paddingBottom: px(10),
                              }}
                            >
                              <Sector
                                isBookingStyle
                                id={item?.id}
                                sector={item}
                                active={selectedSectorId === item?.id}
                                locations={locations}
                                selectedLocationId={selectedLocationId}
                                onClick={() => {
                                  setSelectedSectorId(item?.id);
                                }}
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  )}
                  {!isHorisontalSectorView && (
                    <div
                      className="grid grid-cols-3"
                      style={{
                        order: isObjectSearch ? 0 : 1,
                      }}
                    >
                      {filteredSectors.map(item => (
                        <div
                          key={item?.id}
                          style={{
                            paddingBottom: px(10),
                          }}
                        >
                          <Sector
                            isBookingStyle
                            id={item?.id}
                            sector={item}
                            active={selectedSectorId === item?.id}
                            locations={locations}
                            selectedLocationId={selectedLocationId}
                            onClick={() => {
                              setSelectedSectorId(item?.id);
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
            <div
              style={{
                paddingTop: px(29),
              }}
            >
              {isObjectSearch
                ? !selectedSectorId && (
                    <div
                      className="opacity-50"
                      style={{
                        color: 'white',
                      }}
                    >
                      <h3
                        className="font-light"
                        style={{
                          fontSize: px(32),
                          marginBottom: px(6),
                          lineHeight: px(18),
                        }}
                      >
                        Поиск по объекту
                      </h3>
                      <p
                        className="font-normal"
                        style={{
                          fontSize: px(15),
                        }}
                      >
                        Чтобы загрузить свободные даты, выберите нажатием нужный объект
                      </p>
                    </div>
                  )
                : !calendarData && (
                    <div
                      className="opacity-50"
                      style={{
                        color: 'white',
                      }}
                    >
                      <h3
                        className="font-light"
                        style={{
                          fontSize: px(32),
                          marginBottom: px(6),
                          lineHeight: px(18),
                        }}
                      >
                        Поиск по дате
                      </h3>
                      <p
                        className="font-normal"
                        style={{
                          fontSize: px(15),
                        }}
                      >
                        Чтобы загрузить объекты, выберите нажатием нужные даты, прокручивая влево -
                        вправо, календарную сетку. Параметры заезда и выезда отобразятся на
                        календаре если выделить объект нажатием. Синим цветом отображается итоговая
                        сумма
                      </p>
                    </div>
                  )}
            </div>
          </div>
        </div>
        <ScrollButtonsContainer>
          <CircleButton
            className={isHorisontalSectorView ? 'rotate-90' : ''}
            icon={{
              type: TypesIcon.HORIZONTAL,
              viewBox: '0 0 28 8',
              width: px(28),
              height: px(8),
            }}
            onClick={() => {
              setIsHorisontalSectorView(!isHorisontalSectorView);
            }}
          />
          {selectedSectorId && calendarData && (
            <CircleButton
              icon={{
                type: TypesIcon.INFOCURSIVE,
                viewBox: '0 0 17 25',
                width: px(17),
                height: px(25),
              }}
              onClick={() => {
                console.log('calendarData', calendarData);

                // setBooking({
                //   calendarData,
                //   selectedSectorId,
                //   people: `${filterData?.counterGuests ?? 0} + ${filterData?.counterHelpers ?? 0}`,
                // });
                // navigate(`/booking/${object?.id}/bookable-object/preview`);
              }}
            />
          )}
          <CircleButton
            icon={{
              type: TypesIcon.EYEICONBLUE,
              viewBox: '0 0 26.47 16.87',
              width: px(26.47),
              height: px(16.87),
            }}
            onClick={() => {
              navigate(`/object/${object?.id}`);
            }}
          />
        </ScrollButtonsContainer>
      </DraggableModal>
      {sortShow && (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            setSortShow(false);
          }}
          isLine={false}
        >
          <div>
            <ClosePopupLine
              style={{
                paddingTop: px(10),
                paddingBottom: px(0),
                height: px(0),
              }}
            />
            <Header
              topMargin={0}
              showCrossButton
              showHeaderTitle
              showLeftIconElement={false}
              showLeftBackButton={false}
              backHandler={() => {
                setSortShow(false);
              }}
            />
          </div>

          <div
            style={{
              height: '100%',
              backgroundImage: `url(${bgBlue})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100% auto',
              backgroundPosition: 'center top',
              backgroundAttachment: 'fixed',
              paddingRight: px(15),
              paddingLeft: px(15),
            }}
          >
            <div
              className="flex justify-center"
              style={{
                paddingTop: px(29),
                paddingBottom: px(43),
              }}
            >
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
              <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Сортировка</h4>
            </div>

            <div>
              {Object.values(SORT_TYPES).map(item => (
                <div
                  key={item?.value}
                  className="flex flex-row items-center justify-between"
                  style={{
                    marginBottom: px(50),
                  }}
                >
                  <span
                    style={{
                      color: 'white',
                      fontSize: px(20),
                      opacity: sortSelectedValue === item?.value ? '100%' : '50%',
                    }}
                  >
                    {item?.label}
                  </span>
                  <Checkbox
                    checked={sortSelectedValue === item?.value}
                    value={item?.value}
                    onChange={() => {
                      setSortSelectedValue(item?.value);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </DraggableModal>
      )}
    </main>
  );
};
export default SectorSelection;
