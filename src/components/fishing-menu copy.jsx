import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getEvent } from '../actions/event';
import { px } from '../constants/Px';
import { CircleButton } from '../new-architecture/shared';
import { galleryObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { DropdownList } from './dropdown-list';
import { Filter } from './filter';

export const FishingMenu = ({
  objectDropdownList,
  index,
  modalType,
  selectedOptionsObjectFilters,
  setSelectedOptionsObjectFilters,
  selectedObjectFiltersRest,
  setSelectedObjectFiltersRest,
  selectedObjectFiltersService,
  setSelectedObjectFiltersService,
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
}) => {
  const eventObject = useSelector(galleryObjectSelector);
  const dispatch = useDispatch();
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    dispatch(getEvent({ id: 12 }));
  }, []);

  return (
    <div className=" relative h-[100%] w-full">
      <div className="flex-column absolute  top-0 flex items-center justify-center">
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
              setSelectedObjectFiltersService={setSelectedObjectFiltersService}
              selectedObjectFiltersService={selectedObjectFiltersService}
              selectedObjectFiltersRest={selectedObjectFiltersRest}
              setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
              selectedOptionsObjectFilters={selectedOptionsObjectFilters}
              setSelectedOptionsObjectFilters={setSelectedOptionsObjectFilters}
              modalType={modalType}
              setShowFilters={setShowFilters}
              setDate={setDate}
              setImgUrl={setImgUrl}
              imgUrl={imgUrl}
              setSchemaUrl={setSchemaUrl}
              schemaUrl={schemaUrl}
              formData={formData}
              saveDescription={saveDescription}
              setSaveDescription={setSaveDescription}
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
          <CircleButton
            onClick={() => {
              setShowFilters(true);
              setLocationsNameId({
                id: objectDropdownList[0].id,
                title: objectDropdownList[0].title,
              });
            }}
            icon={{
              type: TypesIcon.PLUS,
              viewBox: '0 0 19.785 19.785',
              width: px(19.785),
              heigh: px(19.785),
              fill: '#0A84FE',
            }}
          />
        </div>
      )}
    </div>
  );
};
export default FishingMenu;
