import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ event }) => event;
export const cardsSelector = createSelector(selectRoot, event => event?.cards);
export const eventSelector = createSelector(selectRoot, event => event?.event);
export const profileEventSelector = createSelector(selectRoot, (event) => event?.profileEvent);
export const eventsSelector = createSelector(selectRoot, event => event?.events);
export const eventActiveIdSelector = createSelector(selectRoot, event => event?.eventActiveId);
