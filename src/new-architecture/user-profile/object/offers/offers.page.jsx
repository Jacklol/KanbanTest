/* eslint-disable sonarjs/no-duplicate-string */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// TODO: this page needs a complete refactor
import { TypesIcon } from '../../../../types/TypesIcon'; // TODO: To new arch
import { Icon, Modal, RoundedButton } from '../../../shared';
import { px } from '../../../utils';
import { useUserProfile } from '../../hooks';
import { Access, AddLocation } from './components';

export const OffersPage = () => {
  const {
    data: { locations },
    setData: setUserProfile,
  } = useUserProfile();
  const navigate = useNavigate();
  const [showAddLocaionModal, setShowAddLocationModal] = useState(false);
  const [showFishingMenuModal, setShowFishingMenuModal] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const [showAccessMenuModal, setShowAccessMenuModal] = useState(false);
  const [modalType, setModalType] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  console.log('showAddLocaionModal', showAddLocaionModal);

  console.log('locations', locations);

  return (
    <>
      <img
        src="/offer-menu.png"
        alt="cover"
        style={{
          position: 'absolute',
          top: px(60),
          minHeight: `calc(100% - ${px(60)})`,
          width: px(320),
          bottom: 0,
          objectFit: 'cover',
        }}
      />
      <div className="home-add-popup-container" style={{ height: px(60) }}>
        <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
          <div className="home-add-popup-content">
            <p className="absolute w-full text-center leading-[27px]" style={{ top: px(21) }}>
              Предложения
            </p>
            <div
              className="search-menu-item-preferences-close"
              onClick={() => navigate(-1)}
              aria-hidden
            >
              <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
            </div>
          </div>
        </div>
      </div>
      <section
        style={{
          position: 'relative',
          zIndex: 5,
          minWidth: px(320),
          height: px(488),
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: px(86),
            left: px(147),
            zIndex: 6,
          }}
        >
          <Icon type={TypesIcon.OFFERMENU} width={px(27)} height={px(30)} viewBox="0 0 27 30" />
        </div>
        <div
          style={{
            position: 'absolute',
            width: px(270),
            height: px(270),
            left: px(25),
            top: px(154),
            zIndex: 6,
          }}
        >
          <img
            src="/offer-menu-border.png"
            alt="border"
            style={{
              width: px(270),
              height: px(270),
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            width: px(146),
            top: px(193),
            left: px(88),
            zIndex: 6,
          }}
        >
          <p
            className="font-normal text-white"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Москоу Кантр…
          </p>
          <p
            className="text-center text-white"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: 7579086
          </p>
        </div>
        <div
          style={{
            position: 'absolute',
            top: px(249),
            left: px(120),
            zIndex: 6,
          }}
        >
          <img
            src="/offer-menu-image.png"
            alt="map"
            style={{
              width: px(80),
              height: px(80),
            }}
          />
        </div>

        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(297), left: px(55), zIndex: 6 }}
        >
          <Icon
            onClick={() => {
              // ssetShowCreateLocation(true);
              // TODO: open location
              // openLocation();
              setShowAddLocationModal(true);
            }}
            type={TypesIcon.ADDPLUS}
            viewBox="0 0 26.95 26.95"
            width={px(26.95)}
            height={px(26.95)}
            fill="#0A84FE"
          />
        </RoundedButton>

        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(346), left: px(102), zIndex: 6, backgroundColor: '#39CA1C' }}
        >
          <Icon
            onClick={() => {}}
            type={TypesIcon.PENSIL}
            viewBox="0 0 18.51 23.873"
            width={px(18.51)}
            height={px(23.873)}
            fill="#FFFFFF"
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(346), left: px(169), zIndex: 6 }}
        >
          <Icon
            onClick={() => {
              // временно
              // TODO: open access
              // openAccess();
              setShowAccessMenuModal(true);
            }}
            type={TypesIcon.ACCESS}
            viewBox="0 0 24.703 26.238"
            width={px(24.703)}
            height={px(26.238)}
            fill="#0A84FE"
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(297), left: px(216), zIndex: 6 }}
        >
          <Icon
            onClick={() => {}}
            type={TypesIcon.PRICE}
            viewBox="0 0 23.355 26.228"
            width={px(23.355)}
            height={px(26.228)}
            fill="#0A84FE"
          />
        </RoundedButton>
      </section>

      <Modal show={showAddLocaionModal} onClose={() => setShowAddLocationModal(false)}>
        <AddLocation
          openFishingMenu={() => setShowFishingMenuModal(true)}
          setActiveIndex={setActiveIndex}
          closeLocation={() => setShowAddLocationModal(false)}
          setModalType={setModalType}
        />
      </Modal>

      {/* <Modal show={showFishingMenuModal} onClose={() => setShowFishingMenuModal(false)}>
        <FishingMenu
          id={locations && locations[activeIndex]?.id}
          objectDropdownList={locations?.map(item => ({ id: item.id, title: item.name }))}
          index={activeIndex}
          selectedObjectFiltersService={selectedObjectFiltersService}
          setSelectedObjectFiltersService={setSelectedObjectFiltersService}
          selectedObjectFiltersRest={selectedObjectFiltersRest}
          setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
          selectedOptionsObjectFilters={selectedOptionsObjectFilters}
          setSelectedOptionsObjectFilters={setSelectedOptionsObjectFilters}
          modalType={modalType}
          setLocationsNameId={setLocationsNameId}
          setImgUrl={setImgUrl}
          setSchemaUrl={setSchemaUrl}
          schemaUrl={schemaUrl}
          formData={formData}
          imgUrl={imgUrl}
          saveDescription={saveDescription}
          setSaveDescription={setSaveDescription}
          setActiveIndex={setActiveIndex}
          date={dataPickerFilters}
          setDate={setDataPickerFilters}
          similarSector={similarSector}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          setShowSort={setShowSort}
          sectors={locations && locations[activeIndex]?.sections}
          handleComponentClick={handleComponentClick}
          setCurrentSector={setCurrentSector}
          imgArr={imgArr}
          tempImgArr={tempImgArr}
          schemaArr={schemaArr}
          tempSchemaArr={tempSchemaArr}
        />
      </Modal> */}

      <Modal show={showAccessMenuModal} onClose={() => setShowAccessMenuModal(false)}>
        <Access
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          openChoice={() => setShowChoiceModal(true)}
        />
      </Modal>
    </>
  );
};

export default OffersPage;
