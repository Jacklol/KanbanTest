import { updateReservation } from '@api/booking';
import COLORS from '@colors';
import { SearchInputResultsItem } from '@components/search-input-results-item';
import SearchInputResultsItemSport from '@components/search-input-results-item-sport';
import { SearchInputResultsNoItem } from '@components/search-input-results-no-item';
import { px } from '@constants/Px';
import React from 'react';
import { useNavigate } from 'react-router';

import { CircleButton, Icon } from '@/new-architecture/shared';
import ObjectOwnerSearchResultItem from '@/new-architecture/shared/object-search-for-owner-modal/components/search-result-item';
import { ScrollButtonsContainer } from '@/new-architecture/shared/scroll-buttons-container/scroll-buttons-container';
import { getReservationSubtitle } from '@/new-architecture/utils/get-sector-types';

import { TypesIcon } from '../types/TypesIcon';

export const MonthAbbrTypes = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

export const SearchInputResults = ({
  searchInputResults,
  setSearchInputOpen,
  clearSearchInput,
  setShowSearch,
  type = '',
  handler,
  sport,
  reservation,
}) => {
  const { events, competitions, guides } = searchInputResults ?? {};
  const noResultsFound = () =>
    events?.length <= 0 && competitions?.length <= 0 && guides?.length <= 0;
  const navigate = useNavigate();

  const onSubmitCompetition = async competition => {
    const data = {
      id: reservation?.id,
      data: {
        ...reservation,
        competitionId: competition,
      },
    };
    const result = await updateReservation(data);
    handler(result.data.data || {});
  };

  const renderResultItem = (objectResult, type) => {
    if (objectResult?.length && Array.isArray(objectResult)) {
      return objectResult
        .filter(result => !result.deletedAt)
        .map(searchInputResult => {
          if (type === 'reservations') {
            return (
              <ObjectOwnerSearchResultItem
                key={searchInputResult?.id}
                title={`№: ${searchInputResult?.id}`}
                subtitle={getReservationSubtitle(searchInputResult) ?? '-'}
                style={{ paddingLeft: px(15), paddingRight: px(15) }}
                Icon={
                  <Icon
                    type={TypesIcon.BOOKING_CHEARE_BLACK_FAT}
                    viewBox="0 0 29.008 31.983"
                    width={px(24.13)}
                    height={px(26.85)}
                  />
                }
                onClick={() =>
                  navigate(
                    `/booking/${searchInputResult?.section?.[0]?.section.location.eventId}/reservation/${searchInputResult?.id}`,
                  )
                }
              />
            );
          }
          if (sport || type === 'competitions') {
            return (
              <SearchInputResultsItemSport
                key={searchInputResult.id}
                title={searchInputResult.name}
                object={searchInputResult}
                handler={sport ? onSubmitCompetition : handler}
                sport={sport}
                setShowSearch={setShowSearch}
              />
            );
          }
          return (
            <SearchInputResultsItem
              type={type}
              sport={sport}
              key={searchInputResult.id}
              svg={searchInputResult.svg}
              title={searchInputResult.name}
              location={
                searchInputResult.event_contacts?.[0] ||
                searchInputResult.competition_cabinet_contacts?.[0] ||
                searchInputResult.guide_cabinet_contacts?.[0]
              }
              object={searchInputResult}
              eventTypeId={searchInputResult.eventTypeId}
              setShowSearch={setShowSearch}
              handler={handler}
            />
          );
        });
    }
    return null;
  };

  return (
    <div className="search-input-results-container-overflow">
      <div className={`search-input-results-container ${noResultsFound() ?? 'no-items'}`}>
        {type ? (
          renderResultItem(searchInputResults?.[type], type)
        ) : (
          <>
            {renderResultItem(searchInputResults?.events, 'events')}
            {renderResultItem(searchInputResults?.guides, 'guides')}
            {renderResultItem(searchInputResults?.competitions, 'competitions')}
            {renderResultItem(searchInputResults?.reservations, 'reservations')}
            {sport && renderResultItem(searchInputResults)}
          </>
        )}
        {noResultsFound() ?? <SearchInputResultsNoItem />}
      </div>
      <ScrollButtonsContainer>
        <CircleButton
          onClick={() => {
            setSearchInputOpen(false);
            clearSearchInput();
          }}
          icon={{
            type: TypesIcon.ROUNDEDRETURN,
            viewBox: '0 0 28.451 26.164',
            width: px(28.451),
            height: px(26.164),
            className: `text-[#0a84fe]`,
            fill: COLORS.blueVivid,
          }}
        />
      </ScrollButtonsContainer>
    </div>
  );
};
