import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ section }) => section;

export const sectionsSelector = createSelector(selectRoot, section => section?.sections);
export const sectionsNumbersSelector = createSelector(
  selectRoot,
  section => section?.sectionsNumbers,
);
