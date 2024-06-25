import bgBlue from '@assets/images/bg-blue.jpg';
import { values } from 'lodash';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Checkbox } from '../../../components/checkbox';
import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { DraggableModal } from '../../shared/modal';
import { px } from '../../utils';
import { IconsType } from '../constants/types';
import { useBooking } from '../hooks';
import { Calendar } from '../shared/calendar';
import { Header } from '../shared/header';

export const SectorSelection = () => {
  const {
    setData: setBooking,
    data: { locations, object, filterData, selectedSections },
  } = useBooking();
  const [isObjectSearch, setIsObjectSearch] = useState(false);
  const [sortShow, setSortShow] = useState(false);
  const [sortSelected, setSortSelected] = useState('default');
  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!filterData) {
      setBooking({
        filterData: Number(localStorage.getItem('filter_data')) || 0,
      });
    }
  }, [filterData]);

  useLayoutEffect(() => {
    if (filterData) {
      localStorage.setItem('filter_data', filterData);
    }
  }, [filterData]);

  const filteredSectors = useMemo(() => {
    const foundArraySection = [];

    if (selectedSections && filterData?.activeFilters) {
      return 123;
    }

    return selectedSections.filter(section => {
      // eslint-disable-next-line no-restricted-syntax
      for (const element of filterData.activeFilters) {
        const { conditions, conditionsUnInclude } = IconsType[element];

        const checkMatch = item => {
          if (conditions.includes(item)) {
            return true;
          }
          if (conditionsUnInclude.includes(item)) {
            return false;
          }
          return conditions.some(cond => checkMatch(cond));
        };

        foundArraySection.push(filterData.activeFilters.every(filter => checkMatch(filter)));
      }

      return foundArraySection;
    });
  }, []);

  useEffect(() => {
    console.log('filteredSectors', filteredSectors);
    console.log('selectedSections', selectedSections);
    console.log('selectedSections', filterData.activeFilters);
  });

  return (
    <main>
      <DraggableModal
        onClose={() => {
          navigate(`/booking/${object?.id}/filter`);
        }}
      >
        <div
          style={{
            marginTop: px(-20),
          }}
        >
          <Header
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
              // TODO: fixed
              height: false ? '100%' : '100vh',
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

            <div
              style={{
                marginBottom: px(5),
              }}
            >
              <Calendar horizontal />
            </div>

            {isObjectSearch ? (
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
            ) : (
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
                  вправо, календарную сетку. Параметры заезда и выезда отобразятся на календаре если
                  выделить объект нажатием. Синим цветом отображается итоговая сумма
                </p>
              </div>
            )}
          </div>
        </div>
      </DraggableModal>
      {sortShow && (
        <DraggableModal
          onClose={() => {
            setSortShow(false);
          }}
          isLine={false}
        >
          <div
            style={{
              marginTop: px(-20),
            }}
          >
            <Header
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
              {[
                { label: 'По умолчанию', value: 'default' },
                { label: 'По цене', value: 'price' },
                // frizone first after fo nomber sectors:
                { label: 'Последовательно', value: 'consistently' },
                { label: 'Сначала акции', value: 'discounts' },
              ].map(item => (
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
                      opacity: sortSelected === item?.value ? '100%' : '50%',
                    }}
                  >
                    {item?.label}
                  </span>
                  <Checkbox
                    checked={sortSelected === item?.value}
                    value={item?.value}
                    onChange={() => {
                      setSortSelected(item?.value);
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
