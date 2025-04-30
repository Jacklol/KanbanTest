import { request } from '../../../../../helpers/api/request';

export const fetchFreezoneReservedDates = async (sectionId, type) =>
  await request({
    url: `reservation/freezoneandice`,
    method: 'POST',
    data: { sectionId, type },
  }).then(response => response.data);

export const fetchFreezoneReservedIntersectedDates = async (locationId, type, sectorType) =>
  await request({
    url: `reservation/freezoneandiceIntersected`,
    method: 'POST',
    data: { locationId, type, sectorType },
  }).then(response => response.data);
