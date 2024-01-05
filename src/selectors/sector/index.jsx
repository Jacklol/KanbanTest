import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ sector }) => sector;

export const sectorsSelector = createSelector(selectRoot, sector => sector?.sectors);
