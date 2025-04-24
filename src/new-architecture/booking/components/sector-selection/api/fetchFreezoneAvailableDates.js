import { request } from '../../../../../helpers/api/request';

export const fetchFreezoneAvailableDates = async (sectionId, count, type) =>
  await request({
    url: `reservation/freezoneandice`,
    method: 'POST',
    data: { sectionId, count, type },
  });
