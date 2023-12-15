
import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ favourites }) => favourites;
export const favouritesSelector = createSelector(selectRoot, (favourites) => favourites?.favourites);
