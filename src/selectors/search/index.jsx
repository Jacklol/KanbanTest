import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ searchedValue }) => searchedValue;

export const searchSelector = createSelector(
  selectRoot,
  searchedValue => searchedValue?.valueSearch,
);
export const searchCompetitionSelector = createSelector(
  selectRoot,
  searchedValue => searchedValue?.valueSearchCompetition,
);
