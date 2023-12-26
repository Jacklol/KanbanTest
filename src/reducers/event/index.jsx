import { createReducer } from '@reduxjs/toolkit';

import { getEvent, locationEvent } from '../../actions/event';

export const event = createReducer({}, builder => {
  builder.addCase(locationEvent.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data?.data,
  }));
  builder.addCase(getEvent.fulfilled, (state, { payload }) => ({
    ...state,
    event: payload?.data,
  }));
});

export const eventObject = createReducer({}, builder => {
  builder.addCase(getEvent.fulfilled, (state, { payload }) => ({
    ...state,
    object: payload?.data,
    images: [
      payload?.data?.EventAttachment?.filter(index => index.type === 'LOGO')[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === 'LOGO')[0].id,
            src: `https://spx.yudgin.com${
              payload?.data?.EventAttachment?.filter(index => index.type === 'LOGO')[0].imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === 'LOGO')[0].type,
          }
        : { id: 1, src: '', type: 'blueBg' },

      payload?.data?.EventAttachment?.filter(index => index.type === 'POSTCARD')[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === 'POSTCARD')[0].id,
            src: `https://spx.yudgin.com${
              payload?.data?.EventAttachment?.filter(index => index.type === 'POSTCARD')[0].imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === 'POSTCARD')[0]
              .type,
          }
        : { id: 2, src: '', type: 'blueBg' },

      payload?.data?.EventAttachment?.filter(index => index.type === 'BANNER')[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === 'BANNER')[0].id,
            src: `https://spx.yudgin.com${
              payload?.data?.EventAttachment?.filter(index => index.type === 'BANNER')[0].imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === 'BANNER')[0].type,
          }
        : { id: 3, src: '', type: 'blueBg' },

      payload?.data?.EventAttachment?.filter(index => index.type === 'GAME')[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === 'GAME')[0].id,
            src: `https://spx.yudgin.com${
              payload?.data?.EventAttachment?.filter(index => index.type === 'GAME')[0].imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === 'GAME')[0].type,
          }
        : { id: 4, src: '', type: 'blueBg' },

      payload?.data?.EventAttachment?.filter(index => index.type === 'RECREATION')[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === 'RECREATION')[0].id,
            src: `https://spx.yudgin.com${
              payload?.data?.EventAttachment?.filter(index => index.type === 'RECREATION')[0]
                .imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === 'RECREATION')[0]
              .type,
          }
        : { id: 5, src: '', type: 'blueBg' },

      payload?.data?.EventAttachment?.filter(index => index.type === 'SERVICE')[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === 'SERVICE')[0].id,
            src: `https://spx.yudgin.com${
              payload?.data?.EventAttachment?.filter(index => index.type === 'SERVICE')[0].imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === 'SERVICE')[0].type,
          }
        : { id: 6, src: '', type: 'blueBg' },
    ],
  }));
});
