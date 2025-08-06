import { request } from '../../helpers/api/request';

export const showLocations = async data =>
  request({
    url: `location/${data?.eventId}/show`,
    method: 'PUT',
  });
