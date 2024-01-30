import { sectionPost } from '../../../../api/section';
import { sectionUpdate } from '../../../../api/section/update-section';
import { request } from '../../../../helpers/api/request';
import { toFormData } from '../../../utils';
import { mapFieldsToPayload } from '../helpers/sector.helpers';

export const sectorRequest = async (fields, locationId, sectorId) => {
  const formData = toFormData(await mapFieldsToPayload(fields, locationId));

  return sectorId ? sectionUpdate(sectorId, formData) : sectionPost(formData);
};

export const propagateSector = async (sector, locationId, startingNumber, endingNumber) => {
  const payload = {
    ...sector,
    locationId,
    startingNumber,
    endingNumber,
  };

  return request({
    url: 'section/copy',
    headers: {
      'Content-Type': 'application/json;',
    },
    method: 'POST',
    data: payload,
  });
};
