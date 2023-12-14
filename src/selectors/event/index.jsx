
import { createSelector } from '@reduxjs/toolkit';



export const selectRoot = ({ event }) => event;
export const cardsSelector = createSelector(selectRoot, (event) => event?.cards);
export const eventObjectSelector = createSelector(selectRoot, (event) =>event?.ob)
