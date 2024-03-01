/* eslint-disable sonarjs/no-duplicate-string */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { addLeadingZeros } from '../../../constants/Function';
// TODO: this page needs a complete refactor
import { TypesIcon } from '../../../types/TypesIcon'; // TODO: To new arch
import { CircleButton, Icon, Modal } from '../../shared';
import { px } from '../../utils';
import avatarPlaceholder from '../../../assets/images/avatar-placeholder.png';
import { useProfile } from '../hooks';
import { Access, AddLocation, FishingMenu, Price } from './components';

export const OffersPage = () => {
  const navigate = useNavigate();
  const [showAddLocaionModal, setShowAddLocationModal] = useState(false);
  const [showFishingMenuModal, setShowFishingMenuModal] = useState(false);
  const [showAccessMenuModal, setShowAccessMenuModal] = useState(false);
  const [showPriceMenuModal, setShowPriceMenuModal] = useState(false);

  const {
    data: { object },
  } = useProfile();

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
            <p className="absolute w-full text-center" style={{ top: px(21), lineHeight: px(27) }}>
              Предложения
            </p>
            <div
              className="search-menu-item-preferences-close"
              onClick={() => navigate('/user-object')}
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
            className="line-clamp-1 text-ellipsis break-words text-center align-middle font-normal text-white"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {object?.name}
          </p>
          <p
            className="text-center text-white"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: {addLeadingZeros(object?.id)}
          </p>
        </div>
        <div
          className="isolate overflow-hidden"
          style={{
            position: 'absolute',
            top: px(249),
            left: px(120),
            zIndex: 6,
            borderRadius: px(9999),
          }}
        >
          <img
            src={
              object?.EventAttachment?.find?.(e => e?.type === 'LOGO')?.imageUrl
                ? `${process.env.REACT_APP_STATIC_URL}${
                    object?.EventAttachment?.find?.(e => e?.type === 'LOGO')?.imageUrl
                  }`
                : `${avatarPlaceholder}`
            }
            alt="map"
            style={{
              width: px(80),
              height: px(80),
            }}
          />
        </div>

        {/* <RoundedButton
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
            onClick={() => navigate('/offers/edit')}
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
            onClick={() => setShowAccessMenuModal(true)}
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
          onClick={() => setShowPriceMenuModal(true)}
        >
          <Icon
            type={TypesIcon.PRICE}
            viewBox="0 0 23.355 26.228"
            width={px(23.355)}
            height={px(26.228)}
            fill="#0A84FE"
          />
        </RoundedButton> */}

        <CircleButton
          className="!absolute"
          style={{ top: px(297), left: px(55), zIndex: 6 }}
          icon={{
            type: TypesIcon.ADDPLUS,
            viewBox: '0 0 26.95 26.95',
            width: px(26.95),
            height: px(26.95),
          }}
          onClick={() => setShowAddLocationModal(true)}
        />

        <CircleButton
          className="!absolute"
          style={{ top: px(346), left: px(102), zIndex: 6 }}
          onClick={() => navigate('/offers/edit')}
          icon={{
            type: TypesIcon.PENSIL,
            viewBox: '0 0 18.51 23.873',
            width: px(18.51),
            height: px(23.873),
            fill: '#0A84FE',
          }}
        />
        <CircleButton
          className="!absolute"
          style={{ top: px(346), left: px(169), zIndex: 6 }}
          onClick={() => setShowAccessMenuModal(true)}
          icon={{
            type: TypesIcon.ACCESS,
            viewBox: '0 0 24.703 26.238',
            width: px(24.703),
            height: px(26.238),
            fill: '#0A84FE',
          }}
        />
        <CircleButton
          className="!absolute"
          style={{ top: px(297), left: px(216), zIndex: 6 }}
          icon={{
            type: TypesIcon.PRICE,
            viewBox: '0 0 23.355 26.228',
            width: px(23.355),
            height: px(26.228),
            className: '[&_*]:!stroke-[#0A84FE]',
          }}
          onClick={() => setShowPriceMenuModal(true)}
        />
      </section>

      <Modal show={showAddLocaionModal} onClose={() => setShowAddLocationModal(false)}>
        <AddLocation
          onClose={() => {
            setShowFishingMenuModal(true);
            setShowAddLocationModal(false);
          }}
        />
      </Modal>

      <Modal show={showFishingMenuModal} onClose={() => setShowFishingMenuModal(false)}>
        <FishingMenu />
      </Modal>

      <Modal show={showAccessMenuModal} onClose={() => setShowAccessMenuModal(false)}>
        <Access />
      </Modal>

      <Modal show={showPriceMenuModal} onClose={() => setShowPriceMenuModal(false)}>
        <Price />
      </Modal>
    </>
  );
};

export default OffersPage;
