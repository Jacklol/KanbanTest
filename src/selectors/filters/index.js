import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ filter }) => filter;
export const filterCompetitionsSelector = createSelector(
  selectRoot,
  filter => filter?.filterCompetitions,
);
export const filterGuidesSelector = createSelector(selectRoot, filter => filter?.filterGuides);
export const filterObjectsSelector = createSelector(selectRoot, filter => filter?.filterObjects);
export const filterFishingSelector = createSelector(selectRoot, filter => filter?.filterFishing);
export const filterRestSelector = createSelector(selectRoot, filter => filter?.filterRest);
export const filterServiceSelector = createSelector(selectRoot, filter => filter?.filterService);

export const filtersSelector = {
  competitions: createSelector(selectRoot, filter => filter?.filterCompetitions),
  guides: createSelector(selectRoot, filter => filter?.filterGuides),
  objects: createSelector(selectRoot, filter => filter?.filterObjects),
  fishing: createSelector(selectRoot, filter => filter?.filterFishing),
  rest: createSelector(selectRoot, filter => filter?.filterRest),
  service: createSelector(selectRoot, filter => filter?.filterService),
};
