import { request } from '../../helpers/api/request';

export const editLocation = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `location/${data.locationId}`,
    method: 'PUT',
    data: { isVisible: data.isVisible, name: data.name },
  });

  return response;
};
