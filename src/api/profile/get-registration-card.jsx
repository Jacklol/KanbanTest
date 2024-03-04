import { request } from '@/helpers/api/request';

export const getRegistrationCard = async ({ profileId, eventId }) =>
  request({
    url: `profile/registration-card/${profileId}?eventId=${eventId}`,
    method: 'GET',
  });
