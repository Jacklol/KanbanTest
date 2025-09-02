import { request } from '../../helpers/api/request';

export const deleteSection = async sectionId => {
  const response = await request({
    url: `section/${sectionId}`,
    method: 'DELETE',
  });

  return response;
};
