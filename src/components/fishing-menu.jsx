import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getEvent } from '../actions/event';
import { sectorModal } from '../constants/Component/sector-modal';
import { px } from '../constants/Px';
import { galleryObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { DropdownList } from './dropdown-list';
import { Filter } from './filter';
import { Icon } from './Icon';
import { RoundedButton } from './rounded-button';
import { Sector } from './sector';

export const FishingMenu = ({
  id,
  objectDropdownList,
  index,
  modalType,
  selectedOptionsObjectFilters,
  setSelectedOptionsObjectFilters,
  selectedObjectFiltersRest,
  setSelectedObjectFiltersRest,
  selectedObjectFiltersService,
  setSelectedObjectFiltersService,
  date,
  setDate,
  formData,
  setSchemaUrl,
  setImgUrl,
  setLocationsNameId,
  imgUrl,
  schemaUrl,
  saveDescription,
  setSaveDescription,
  setActiveIndex,
  similarSector,
  showSort,
  setShowSort,
  handleComponentClick,
  selectedItems,
  setSelectedItems,
  showFilters,
  setShowFilters,
  sectors,
  setCurrentSector,
  setCurrentSectorData,
  imgArr,
  tempImgArr,
  schemaArr,
  tempSchemaArr,
}) => {
  const eventObject = useSelector(galleryObjectSelector);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getEvent({ id: 12 }));
  }, []);
  useEffect(() => {
    console.log('ALL SECTORS:', sectors);
  }, [sectors]);
  return (
    <div className=" relative h-full w-full overflow-y-auto">
      <div
        className="flex-column absolute  top-0 flex items-center justify-center"
        style={{ width: '100%' }}
      >
        <p
          className="font-light"
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingTop: px(2),
            paddingBottom: px(12),
          }}
        >
          {modalType === 1 ? 'Рыбалка' : modalType === 2 ? 'Отдых' : 'Услуги'}
        </p>
        <div
          style={{
            paddingRight: px(11),
            paddingLeft: px(11),
            paddingBottom: px(80),
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: px(290),
            }}
          >
            <DropdownList
              setActiveIndex={setActiveIndex}
              index={index}
              objectDropdownList={objectDropdownList}
            />
          </div>
          {!showFilters && (
            <div
              style={{
                paddingTop: px(20),
                gap: px(10),
                paddingBottom: px(80),
              }}
              className="flex flex-wrap"
            >
              {sectors?.map(item => (
                <Sector
                  key={item?.id}
                  sectorNumber={item?.number}
                  discount={item?.discount}
                  onClick={() => {
                    handleComponentClick(item?.id);
                    setShowFilters(true);
                    setCurrentSector(item);
                  }}
                  type={item}
                  price={item?.price}
                />
              ))}
            </div>
          )}

          {showFilters && (
            <Filter
              id={id}
              setSelectedObjectFiltersService={setSelectedObjectFiltersService}
              selectedObjectFiltersService={selectedObjectFiltersService}
              selectedObjectFiltersRest={selectedObjectFiltersRest}
              setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
              selectedOptionsObjectFilters={selectedOptionsObjectFilters}
              setSelectedOptionsObjectFilters={setSelectedOptionsObjectFilters}
              modalType={modalType}
              date={date}
              setDate={setDate}
              setImgUrl={setImgUrl}
              imgUrl={imgUrl}
              setSchemaUrl={setSchemaUrl}
              schemaUrl={schemaUrl}
              formData={formData}
              saveDescription={saveDescription}
              setSaveDescription={setSaveDescription}
              similarSector={similarSector}
              imgArr={imgArr}
              tempImgArr={tempImgArr}
              schemaArr={schemaArr}
              tempSchemaArr={tempSchemaArr}
              setShowFilters={setShowFilters}
            />
          )}
        </div>
      </div>
      {!showFilters && (
        <div
          className="fixed flex w-full max-w-[768px] flex-row items-center justify-center"
          style={{
            bottom: px(54),
            gap: px(10),
          }}
        >
          <RoundedButton
            bgShadow
            onClick={() => {
              setShowFilters(true);
              setLocationsNameId({
                id: objectDropdownList[0].id,
                title: objectDropdownList[0].title,
              });
            }}
          >
            <Icon
              type={TypesIcon.PLUS}
              width={px(19.785)}
              height={px(19.785)}
              viewBox="0 0 19.785 19.785"
              fill="#0A84FE"
            />
          </RoundedButton>
          {sectorModal.length > 0 && (
            <RoundedButton bgShadow>
              <Icon
                onClick={() => {
                  setShowSort(true);
                }}
                type={TypesIcon.FILTER}
                viewBox="0 0 25 24"
                width={px(25)}
                height={px(24)}
              />
            </RoundedButton>
          )}
        </div>
      )}
    </div>
  );
};
export default FishingMenu;
