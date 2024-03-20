import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ guide }) => guide;
export const guidesSelector = createSelector(selectRoot, guide => guide?.guides);
export const guideSelector = createSelector(selectRoot, guide => guide?.guide);
/* export const competitionLogoSelector = createSelector(selectRoot, competition => competition?.logo);
export const competitionGallerySelector = createSelector(
  selectRoot,
  competition => competition?.gallery,
); */
export const listOfCompetitionsSelector = createSelector(
  selectRoot,
  guide => guide?.listOfCompetitions,
);

/* export const competitionEventsSelector = createSelector(
  selectRoot,
  competition => competition?.competitionEvents,
);
export const competitionSchemasSelector = createSelector(
  selectRoot,
  competition => competition?.schema,
);
export const competitionProtocolsSelector = createSelector(
  selectRoot,
  competition => competition?.protocol,
);
export const competitionNewsSelector = createSelector(selectRoot, competition => competition?.news); */
