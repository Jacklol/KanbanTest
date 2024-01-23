import React, { useMemo, useState } from 'react';

import { sectorModal } from '../../../../../../constants/Component/sector-modal';
import { px } from '../../../../../../constants/Px';
import { TypesIcon } from '../../../../../../types/TypesIcon';
import { Dropdown, Icon, RoundedButton } from '../../../../../shared';
import { useUserProfile } from '../../../../hooks';
import { Sector, SectorForm, SortModal } from './components';
import { sortOptions } from './constants/sort-options';

export const FishingMenu = () => {
  const {
    data: { locations, selectedLocation },
    setData: setUserProfile,
  } = useUserProfile();
  const [showSectorForm, setShowSectorForm] = useState(false);
  const [currentSector, setCurrentSector] = useState();
  const [showSortModal, setShowSortModal] = useState(false);
  const [sortOption, setSortOption] = useState(sortOptions[0]);

  const { sections: sectors, type: locationCategory } = selectedLocation;

  const sortedSectors = useMemo(
    () => sectors?.sort(sortOption?.cb),
    [sortOption, selectedLocation],
  );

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
          {locationCategory === 'FISHING'
            ? 'Рыбалка'
            : locationCategory === 'REST'
              ? 'Отдых'
              : 'Услуги'}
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
            <Dropdown
              items={locations?.map(({ name: label, id: value }) => ({ label, value }))}
              // eslint-disable-next-line unicorn/consistent-destructuring
              value={selectedLocation?.id}
              onChange={id =>
                setUserProfile({ selectedLocation: locations?.find(i => i?.id === id) })
              }
            />
          </div>
          {!showSectorForm && (
            <div
              style={{
                paddingTop: px(20),
                gap: px(10),
                paddingBottom: px(80),
              }}
              className="flex flex-wrap"
            >
              {sortedSectors?.map(item => (
                <Sector
                  key={item?.id}
                  sector={item}
                  onClick={() => {
                    setCurrentSector(item);
                    setShowSectorForm(true);
                  }}
                />
              ))}
            </div>
          )}

          {showSectorForm && <SectorForm sector={currentSector} />}
          {/* {showSectorForm && (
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
          )} */}
        </div>
      </div>
      {!showSectorForm && (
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
              setShowSectorForm(true);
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
                onClick={() => setShowSortModal(true)}
                type={TypesIcon.FILTER}
                viewBox="0 0 25 24"
                width={px(25)}
                height={px(24)}
              />
            </RoundedButton>
          )}
        </div>
      )}

      <SortModal
        show={showSortModal}
        onClose={() => setShowSortModal(false)}
        options={sortOptions}
        onChange={option => {
          setSortOption(option);
          setShowSortModal(false);
        }}
      />
    </div>
  );
};
export default FishingMenu;
