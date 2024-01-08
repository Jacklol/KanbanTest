import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ location }) => location;

export const locationsSelector = createSelector(selectRoot, location => location?.locations);
