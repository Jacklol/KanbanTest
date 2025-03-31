import { updateReservation } from '@api/booking';
import COLORS from '@colors';
import { SearchInputResultsItem } from '@components/search-input-results-item';
import { SearchInputResultsNoItem } from '@components/search-input-results-no-item';
import { px } from '@constants/Px';
import React, { useState } from 'react';

import { CircleButton } from '@/new-architecture/shared';
import { ScrollButtonsContainer } from '@/new-architecture/shared/scroll-buttons-container/scroll-buttons-container';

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

  const [competition, setCompetition] = useState();

  const renderResultItem = (objectResult, type) => {
    if (objectResult) {
      return objectResult
        .filter(result => !result.deletedAt)
        .map(searchInputResult => (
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
            handler={sport ? setCompetition : handler}
          />
        ));
    }
    return null;
  };

  const onSubmitCompetition = async () => {
    const data = {
      id: reservation?.id,
      data: {
        ...reservation,
        startDate: `${reservation?.startDate?.toString().slice(11, 15)}-${MonthAbbrTypes[reservation?.startDate?.toString().slice(4, 7)]}-${reservation?.startDate?.toString().slice(8, 10)} ${reservation?.startDate?.toString().slice(16, 24)}`,
        endDate: `${reservation?.endDate?.toString().slice(11, 15)}-${MonthAbbrTypes[reservation?.endDate?.toString().slice(4, 7)]}-${reservation?.endDate?.toString().slice(8, 10)} ${reservation?.endDate?.toString().slice(16, 24)}`,
        competitionId: competition,
      },
    };
    const result = await updateReservation(data);
    handler(result.data.data || {});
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
        {competition && (
          <CircleButton
            onClick={onSubmitCompetition}
            icon={{
              type: TypesIcon.CONFIRM,
              viewBox: '0 0 19.59 24.806',
              width: px(19.59),
              height: px(24.806),
              className: `text-[#0a84fe]`,
              fill: COLORS.blueVivid,
            }}
          />
        )}
      </ScrollButtonsContainer>
    </div>
  );
};
