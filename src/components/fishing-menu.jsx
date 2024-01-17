import React, { useState } from 'react';

import { getEvent } from '../actions/event';
import { px } from '../constants/Px';
import { galleryObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { DropdownList } from './dropdown-list';
import { Filter } from './filter';
import { Icon } from './Icon';
import { RoundedButton } from './rounded-button';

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
  imgArr,
  tempImgArr,
  schemaArr,
  tempSchemaArr,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className=" relative h-[100%] w-full overflow-y-scroll">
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
            paddingRight: px(15),
            paddingLeft: px(15),
            paddingBottom: px(80),
            width: '100%',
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
              setShowFilters={setShowFilters}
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
            />
          )}
        </div>
      </div>
      {!showFilters && (
        <div
          className=" fixed flex w-full max-w-[768px] flex-row items-center justify-center"
          style={{
            bottom: px(54),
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
        </div>
      )}
    </div>
  );
};
export default FishingMenu;
