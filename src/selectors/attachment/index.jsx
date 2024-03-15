import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ contacts }) => contacts;
export const attacmentSelector = createSelector(selectRoot, attacment => attacment?.attacment);
