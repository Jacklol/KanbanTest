import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import offersBackground from '../../../../assets/images/offers-bg.png';
import { Icon } from '../../../../components/Icon';
import { Slider } from '../../../../components/slider';
import {
  filterObjectData,
  filterPlaceData,
  fishingFilterData,
} from '../../../../constants/Component/index';
import { galleryObjectSelector } from '../../../../selectors/get-event';
import { TypesIcon } from '../../../../types/TypesIcon';
import { sortOptions } from '../../../constants/sort-options';
import { Dropdown, Modal } from '../../../shared';
import { px } from '../../../utils';
import { useObject } from '../../hooks';
import {
  ObjectOffersCharacteristics,
  ObjectOffersIcons,
  ObjectOffersSectors,
  ObjectOffersTarifCards,
  SortModal,
} from './components';

export const ObjectOffersModal = ({
  activeTarifIndex,
  icons,
  setShowSearch,
  show,
  onClose,
  title,
  eventType,
}) => {
  const [eyeOpen, setEyeOpen] = useState(true);
  const [sortOption, setSortOption] = useState(sortOptions[0]);
  const [showSortModal, setShowSortModal] = useState(false);
  const [currentSector, setCurrentSector] = useState();
  useEffect(() => {
    console.log('currentSector:', currentSector);
  }, []);
  const {
    data: { locations, object, selectedLocation },
    setData: setObject,
  } = useObject();
  const locationsSelector = useMemo(
    () => locations?.filter(location => location?.type === eventType),
    [locations, eventType],
  );

  const { sections: sectors } = selectedLocation || '';
  const sortedSectors = useMemo(
    () => sectors?.sort(sortOption?.cb),
    [sortOption, selectedLocation],
  );
  const gallery = useSelector(galleryObjectSelector);
  const characteristicsItems = useState([
    ...filterPlaceData,
    ...filterObjectData,
    ...fishingFilterData,
  ]);
  return (
    <>
      <Modal show={show} onClose={onClose} title={title}>
        <div
          style={{
            overflowY: 'auto',
            height: '100%',
            paddingBottom: px(80),
            backgroundColor: '#000000',
          }}
        >
          <div className="relative">
            <img
              src={offersBackground}
              alt="offers-background"
              className="z-1 absolute left-0 top-0 w-full max-w-[768px]"
              style={{
                maxHeight: px(422),
              }}
            />
            <div
              className="z-2 relative w-full"
              style={{ paddingTop: px(11), paddingBottom: px(15) }}
            >
              <div
                className="flex-end relative flex w-full justify-end"
                style={{
                  paddingRight: px(15),
                  paddingLeft: px(15),
                  paddingBottom: px(7.13),
                  height: px(39),
                }}
              >
                {eyeOpen && (
                  <div
                    aria-hidden
                    onClick={() => setEyeOpen(false)}
                    className="text-[#0A84FE]"
                    style={{ paddingTop: px(15), marginRight: px(39.53) }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      width={px(26.47)}
                      height={px(16.87)}
                      viewBox="0 0 26.47 16.87"
                    />
                  </div>
                )}
                {!eyeOpen && (
                  <div
                    aria-hidden
                    onClick={() => setEyeOpen(true)}
                    className="text-[#0A84FE]"
                    style={{ paddingTop: px(15), marginRight: px(39.53) }}
                  >
                    <Icon
                      type={TypesIcon.EYECLOSE}
                      width={px(26.47)}
                      height={px(16.87)}
                      viewBox="0 0 26.47 16.87"
                    />
                  </div>
                )}
                <div style={{ marginRight: px(42.5) }}>
                  <Icon
                    fill="#707070"
                    type={TypesIcon.SEVEN}
                    width={px(24.5)}
                    height={px(29)}
                    viewBox="0 0 24.5 29"
                  />
                </div>
                <div
                  aria-hidden
                  className="text-[#707070]"
                  style={{ marginTop: px(6) }}
                  onClick={() => {
                    setShowSortModal(true);
                  }}
                >
                  <Icon
                    type={TypesIcon.FILTER}
                    width={px(25)}
                    height={px(23.61)}
                    viewBox="0 0 25 23.61"
                  />
                </div>
              </div>
              {eyeOpen && (
                <>
                  <div style={{ paddingBottom: px(10), paddingRight: px(15), paddingLeft: px(15) }}>
                    <Dropdown
                      items={locationsSelector?.map(({ name: label, id: value }) => ({
                        label,
                        value,
                      }))}
                      // eslint-disable-next-line unicorn/consistent-destructuring
                      value={selectedLocation?.id}
                      onChange={id =>
                        setObject({ selectedLocation: locations?.find(i => i?.id === id) })
                      }
                      light
                    />
                  </div>
                  <ObjectOffersSectors
                    sectors={sortedSectors}
                    setCurrentSector={setCurrentSector}
                  />
                  <div className="" style={{ paddingTop: px(10), paddingBottom: px(20) }}>
                    <ObjectOffersIcons icons={icons} />
                  </div>
                  <ObjectOffersTarifCards activeTarifIndex={activeTarifIndex} />
                </>
              )}
            </div>
            <div
              className="relative flex w-full flex-col items-center justify-center"
              style={{
                paddingTop: px(5),
                paddingRight: px(15),
                paddingLeft: px(15),
              }}
            >
              <div
                className="flex w-full flex-col items-center justify-center"
                style={{ gap: px(5) }}
              >
                <h4 className="font-[600] text-white">Москоу Кантри Клаб</h4>
                <p
                  className="text-center font-[300] text-white"
                  style={{ marginBottom: px(5), fontSize: px(10), lineHeight: px(13) }}
                >
                  Россия, Московская область, городской округ Красногорск, рабочий поселок Нахабино,
                  ул. Международная
                </p>
                <h4 className="uppercase text-white">Корт большой</h4>
                <p
                  className="font-[400] text-[#39ca1c]"
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                >
                  Сектор 63C, навес
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Фото. Видео
              </p>
              <Slider
                images={gallery?.map(image => ({ type: 'image', src: image.src }))}
                setShowSearch={setShowSearch}
                sliderInRegistrationCard
              />
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                На схеме
              </p>
              <Slider
                images={gallery?.map(image => ({ type: 'image', src: image.src }))}
                setShowSearch={setShowSearch}
                sliderInRegistrationCard
              />
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Характеристики
              </p>
              <ObjectOffersCharacteristics characteristicsItems={characteristicsItems} />
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-[#ffffff]"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                {}
              </p>
              <p className="container text-[#ffffff]">{object?.description}</p>
            </div>
          </div>
        </div>
      </Modal>
      <SortModal
        show={showSortModal}
        onClose={() => setShowSortModal(false)}
        options={sortOptions}
        onChange={option => {
          setSortOption(option);
          setShowSortModal(false);
        }}
      />
    </>
  );
};
export default ObjectOffersModal;
