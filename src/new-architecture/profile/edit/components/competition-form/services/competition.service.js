/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import {
  addCompetitionAttachment,
  deleteCompetitionAttachment,
  getCompetitionCabinet,
  updateCompetitionAttachment,
  updateCompetitionCabinet,
  updateCompetitionsContacts,
} from '../../../../../../api/competition';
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
      await deleteCompetitionAttachment({ id });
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
        const { data } = await addCompetitionAttachment(formData);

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

        const { data } = await updateCompetitionAttachment({ id: image.id, data: formData });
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

const updateCabinetAndContacts = async (competitionId, fields, contactId) => {
  await Promise.all([
    updateCompetitionCabinet({
      data: {
        name: fields.name,
        description: fields.description,
      },
      id: competitionId,
    }),
    updateCompetitionsContacts({
      id: contactId,
      contactsData: {
        country: fields.contacts.country,
        region: fields.contacts.region,
        district: fields.contacts.district,
        street: fields.contacts.street,
        town: fields.contacts.town,
        mainPhone: fields.contacts.mainPhone,
        mainPhoneStartTime: fields.contacts.mainPhoneStartTime,
        mainPhoneEndTime: fields.contacts.mainPhoneEndTime,
        secondaryPhone: fields.contacts.secondaryPhone,
        secondaryPhoneStartTime: fields.contacts.secondaryPhoneStartTime,
        secondaryPhoneEndTime: fields.contacts.secondaryPhoneEndTime,
        email: fields.contacts.email,
        whatsAppLink: fields.contacts.whatsAppLink,
        telegramLink: fields.contacts.telegramLink,
        viberLink: fields.contacts.viberLink,
        socialPageLink: fields.contacts.socialPageLink,
        websiteLink: fields.contacts.websiteLink,
        secondaryWebsiteLink: fields.contacts.secondaryWebsiteLink,
        coordinates: fields.contacts.coordinates?.split(',').map(i => i.trim()),
      },
    }),
  ]);
};

export const updateCompetition = async (competition, fields) => {
  try {
    const { id: competitionId, contacts } = competition;
    // await clearAllAttachments(competitionId);
    // await uploadGalleryAttachments(competitionId, fields.gallery);
    // await uploadAttachments(competitionId, fields.attachments);
    await updateCabinetAndContacts(competitionId, fields, contacts.id);
    // await dispatch(getCompetitionCabinet({ id: competitionId }));
  } catch (error) {
    console.error(error);
  }
};
