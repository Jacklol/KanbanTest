import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ filter }) => filter;
export const filterCompetitionsSelector = createSelector(
  selectRoot,
  filter => filter?.filterCompetitions,
);
export const filterGuidesSelector = createSelector(selectRoot, filter => filter?.filterGuides);
export const filterFishingSelector = createSelector(selectRoot, filter => filter?.filterFishing);
