/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import {
  addGuideAttachment,
  deleteGuideAttachment,
  updateGuideAttachment,
  updateGuideCabinet,
  updateGuidesContacts,
} from '../../../../../../api/guide';
import { urlToBlob } from '../../../../../utils/blob';

export async function handleAttachments(oldFields, fields, setFields, id) {
  const oldAttachments = [
    ...(oldFields?.attachments || []),
    ...(oldFields?.gallery?.map(att => ({ ...att, type: 'GALLERY', id: att.id })) || []),
  ];
  const newAttachments = [
    ...(fields?.attachments || []),
    ...(fields?.gallery?.map(att => ({ ...att, type: 'GALLERY', id: att.id })) || []),
  ].filter(att => att?.src);

  const oldMap = new Map();
  oldAttachments.forEach(a => {
    oldMap.set(a.id, a);
  });

  const attachmentsToAdd = [];
  const attachmentsToUpdate = [];
  const attachmentsToDelete = [];

  for (const newAtt of newAttachments) {
    const currentOldAtt = oldMap.get(newAtt.id);

    if (newAtt.src && newAtt.src.startsWith('blob:') && !currentOldAtt?.src) {
      attachmentsToAdd.push(newAtt);
    } else if (newAtt.src && newAtt.src.startsWith('blob:') && currentOldAtt?.src !== newAtt.src) {
      attachmentsToUpdate.push({ ...newAtt, id: currentOldAtt.id });
    }
  }

  for (const oldAtt of oldAttachments) {
    const existsInNew = newAttachments.some(newAtt => newAtt?.id === oldAtt?.id);
    if (!existsInNew && !attachmentsToDelete.some(att => att?.id === oldAtt?.id)) {
      attachmentsToDelete.push(oldAtt);
    }
  }

  for (const { id, type } of attachmentsToDelete) {
    try {
      await deleteGuideAttachment({ id });
      if (type === 'GALLERY')
        setFields(prev => ({
          ...prev,
          gallery: prev.gallery.filter(att => att.id !== id),
        }));
      else
        setFields(prev => ({
          ...prev,
          attachments: prev.attachments.filter(att => att.id !== id),
        }));
    } catch (error) {
      console.error(`Ошибка при удалении прикрепления ${id}:`, error);
    }
  }

  for (const image of attachmentsToAdd) {
    if (image?.src) {
      try {
        const formData = new FormData();
        formData.append('file', await urlToBlob(image.src));
        formData.append('cabinetId', id);
        formData.append('type', image?.type || image.key.toUpperCase());
        const { data } = await addGuideAttachment(formData);

        const newImage = {
          ...image,
          id: data.id,
        };
        if (image.type === 'GALLERY')
          setFields(prev => ({
            ...prev,
            gallery: [...prev.gallery, newImage],
          }));
        else
          setFields(prev => ({
            ...prev,
            attachments: [...prev.attachments, newImage],
          }));
      } catch (error) {
        console.error('Ошибка при добавлении прикрепления:', error);
      }
    }
  }

  for (const image of attachmentsToUpdate) {
    if (image?.src) {
      try {
        const formData = new FormData();

        formData.append('file', await urlToBlob(image.src));
        formData.append('cabinetId', id);
        formData.append('type', image?.type === 'GALLERY' ? 'GALLERY' : image.key.toUpperCase());

        const { data } = await updateGuideAttachment({ id: image.id, data: formData });
        const newImage = {
          ...image,
          id: data.id,
        };
        if (image.type === 'GALLERY') {
          setFields(prev => ({
            ...prev,
            gallery: prev.gallery.map(item => (item.id === image.id ? newImage : item)),
          }));
        } else {
          setFields(prev => ({
            ...prev,
            attachments: prev.attachments.map(item => (item.id === image.id ? newImage : item)),
          }));
        }
      } catch (error) {
        console.error(`Ошибка при обновлении прикрепления ${image.id}:`, error);
      }
    }
  }
}

export async function updateGuideCabinetService(guideId, fields) {
  return updateGuideCabinet({
    data: {
      name: fields?.name,
      description: fields?.description,
    },
    id: guideId,
  });
}

export async function updateGuideContactsService(contactId, contactFields) {
  return updateGuidesContacts({
    id: contactId,
    contactsData: {
      country: contactFields?.country,
      region: contactFields?.region,
      district: contactFields?.district,
      street: contactFields?.street,
      town: contactFields?.town,
      mainPhone: contactFields?.mainPhone,
      mainPhoneStartTime: contactFields?.mainPhoneStartTime,
      mainPhoneEndTime: contactFields?.mainPhoneEndTime,
      secondaryPhone: contactFields?.secondaryPhone,
      secondaryPhoneStartTime: contactFields?.secondaryPhoneStartTime,
      secondaryPhoneEndTime: contactFields?.secondaryPhoneEndTime,
      email: contactFields?.email,
      whatsAppLink: contactFields?.whatsAppLink,
      telegramLink: contactFields?.telegramLink,
      viberLink: contactFields?.viberLink,
      socialPageLink: contactFields?.socialPageLink,
      websiteLink: contactFields?.websiteLink,
      secondaryWebsiteLink: contactFields?.secondaryWebsiteLink,
      coordinates: contactFields?.coordinates?.split(',')?.map(i => i.trim()),
    },
  });
}

export const updateGuide = async (guide, fields) => {
  try {
    await updateGuideCabinetService(guide?.id, fields);
    await updateGuideContactsService(guide?.contact?.id, fields.contact);
  } catch (error) {
    console.error(error);
  }
};
