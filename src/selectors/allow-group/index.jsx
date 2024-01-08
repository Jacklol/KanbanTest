import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ allowGroup }) => allowGroup;

export const allowGroupSelector = createSelector(selectRoot, allowGroup => allowGroup?.allowGroup);
