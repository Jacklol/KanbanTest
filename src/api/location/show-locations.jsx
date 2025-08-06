import { request } from '../../helpers/api/request';

export const showLocations = async () =>
  request({
    url: `location/show`,
    method: 'PUT',
  });
