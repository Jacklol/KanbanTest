import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ profileAdmin }) => profileAdmin;
export const adminsSelector = createSelector(selectRoot, (profileAdmin) => profileAdmin?.admins);