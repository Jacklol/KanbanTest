/* eslint-disable react/no-array-index-key */
import { isWithinInterval } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React from 'react';

import { px } from '../utils';
import { LocationTypes } from './components/object-offers-modal/types';

const OfferTile = ({
  locationType,
  attachmentType,
  label,
  alt,
  locations,
  object,
  openOffersModal,
}) => {
  const zonedToday = toZonedTime(new Date(), object.timeZone);

  const checkIsBlocked = sectionGroup => {
    console.log('sectionGroup', sectionGroup);

    const zonedStart = toZonedTime(sectionGroup?.blockStart, object.timeZone);
    const zonedEnd = toZonedTime(sectionGroup?.blockEnd, object.timeZone);

    return (
      sectionGroup?.isBlocked && isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
    );
  };

  const checkIsOpen = sectionGroup => {
    const zonedStart = toZonedTime(sectionGroup?.openStart, object.timeZone);
    const zonedEnd = toZonedTime(sectionGroup?.openEnd, object.timeZone);

    return (
      sectionGroup?.isOpen && isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
    );
  };
  const isAvailable = locations
    ?.filter(loc => loc.type === locationType)
    ?.some(
      loc =>
        loc?.sections?.length > 0 &&
        loc.sections.some(section => {
          const sectionGroup = section.accessGroup;
          const isBlocked = checkIsBlocked(sectionGroup);
          const isOpen = checkIsOpen(sectionGroup);

          return !isBlocked && isOpen;
        }),
    );
  const attachment = object?.EventAttachment?.find(item => item.type === attachmentType);
  return (
    <div
      aria-hidden
      onClick={() => isAvailable && openOffersModal(locationType)}
      className={`cursor-pointer overflow-hidden shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)]${isAvailable ? '' : ' opacity-50'}`}
      style={{ height: px(192), width: px(141), borderRadius: px(15) }}
    >
      <div style={{ width: px(141), height: px(110) }}>
        {attachment?.imageUrl ? (
          <img
            src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${attachment.imageUrl}`}
            alt={alt}
            className="h-full w-full object-cover"
            style={{ height: px(110) }}
          />
        ) : (
          <div />
        )}
      </div>
      <p
        className="text-center font-normal"
        style={{ paddingTop: px(20), fontSize: px(15), lineHeight: px(20) }}
      >
        {label}
      </p>
    </div>
  );
};

const OffersComponent = ({ activeTab, locations, openOffersModal, object, attachmentTypes }) => {
  const offers = [
    {
      locationType: LocationTypes.FISHING,
      attachmentType: attachmentTypes.GAME,
      label: 'Рыбалка',
      alt: 'Рыбалка',
    },
    {
      locationType: LocationTypes.REST,
      attachmentType: attachmentTypes.RECREATION,
      label: 'Отдых',
      alt: 'Игра',
    },
    {
      locationType: LocationTypes.SERVICE,
      attachmentType: attachmentTypes.SERVICE,
      label: 'Услуги',
      alt: 'Игра',
    },
  ];

  return (
    <div
      className="container"
      style={{
        minHeight: activeTab === 'Предложения' ? `calc(100dvh - ${px(60)})` : '0',
      }}
    >
      <p
        style={{
          marginBottom: px(9),
          fontSize: px(32),
          lineHeight: px(43),
        }}
      >
        Предложения
      </p>
      <div className="grid grid-cols-2" style={{ gap: px(8), marginBottom: px(22) }}>
        {offers.map((offer, index) => (
          <OfferTile
            key={index}
            locationType={offer.locationType}
            attachmentType={offer.attachmentType}
            label={offer.label}
            alt={offer.alt}
            locations={locations}
            object={object}
            openOffersModal={openOffersModal}
          />
        ))}
      </div>
    </div>
  );
};

export default OffersComponent;
