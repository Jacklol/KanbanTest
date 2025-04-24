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

// export const removeAttachments = async (cabinetId, type) => {
//   const {
//     data: { attachments },
//   } = await getCompetitionCabinet({ id: cabinetId });

//   const filtered = attachments?.filter?.(({ type: t }) => t === type);

//   if (filtered?.length) {
//     await Promise.all(filtered?.map(({ id }) => deleteCompetitionAttachment({ id })));
//   }
// };

// const clearAllAttachments = async competitionId => {
//   const types = ['LOGO', 'POSTCARD', 'BANNER', 'GALLERY'];
//   await Promise.all(types.map(type => removeAttachments(competitionId, type)));
// };

// const uploadGalleryAttachments = async (competitionId, gallery) => {
//   if (!gallery?.length) return;
//   await Promise.all(
//     gallery.map(async (image, index) => {
//       if (image?.src) {
//         const formData = new FormData();
//         formData.append('file', await urlToBlob(image.src, index));
//         formData.append('cabinetId', competitionId);
//         formData.append('type', 'GALLERY');
//         await addCompetitionAttachment(formData);
//       }
//     }),
//   );
// };

// const uploadAttachments = async (competitionId, attachments) => {
//   if (!attachments?.length) return;
//   await Promise.all(
//     attachments.map(async image => {
//       if (image?.src) {
//         const formData = new FormData();
//         formData.append('file', await urlToBlob(image.src));
//         formData.append('cabinetId', competitionId);
//         formData.append('type', image.key?.toUpperCase());
//         await addCompetitionAttachment(formData);
//       }
//     }),
//   );
// };

export async function handleAttachments(defaultObject, fields, setFields) {
  const {
    data: { attachments: oldAttachments = [] },
  } = await getCompetitionCabinet({ id: defaultObject?.id });

  const newAttachments =
    [
      ...(fields?.attachments || []),
      ...(fields.gallery.map(att => ({ ...att, type: 'GALLERY', id: att.id })) || []),
    ] || [];

  console.log('newAttachments', newAttachments);
  console.log('oldAttachments', oldAttachments);

  const oldMap = new Map();
  oldAttachments.forEach(a => {
    oldMap.set(a.id, a);
  });

  const attachmentsToAdd = [];
  const attachmentsToUpdate = [];
  const attachmentsToDelete = [];

  for (const newAtt of newAttachments) {
    const currentOldAtt = oldMap.get(newAtt.id);

    if (!newAtt.src && currentOldAtt?.url) {
      attachmentsToDelete.push(currentOldAtt);
    }
    if (newAtt.src && !currentOldAtt?.url) {
      if (newAtt.src && newAtt.src.startsWith('blob:') && !currentOldAtt?.url) {
        attachmentsToAdd.push(newAtt);
      }
      if (
        newAtt.src &&
        newAtt.src.startsWith('blob:') &&
        currentOldAtt?.url?.startsWith('/uploads/')
      ) {
        attachmentsToUpdate.push({ ...newAtt, id: currentOldAtt.id });
      }
    }
  }

  console.log('attachmentsToDelete', attachmentsToDelete);
  console.log('oldMap', oldMap);

  for (const oldAtt of oldAttachments) {
    const key = oldAtt.type === 'GALLERY' ? oldAtt.id : oldAtt.type;
    const existsInNew = newAttachments.some(newAtt =>
      newAtt.type === 'GALLERY'
        ? newAtt.id === key
        : newAtt.key && newAtt.key.toUpperCase() === key,
    );
    if (!existsInNew && !attachmentsToDelete.some(att => att.id === oldAtt.id)) {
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
        formData.append('cabinetId', defaultObject?.id);
        formData.append('type', image?.type || image.key.toUpperCase());
        const { data } = await addCompetitionAttachment(formData);
        const newImage = {
          src: data.url,
          id: data.id,
          key: data.type,
          first: data.priority === 1 || data.type === 'logo',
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
        formData.append('cabinetId', defaultObject?.id);
        formData.append(
          'type',
          typeof image?.key === 'number' ? 'GALLERY' : image.key.toUpperCase(),
        );

        const { data } = await updateCompetitionAttachment({ id: image.id, data: formData });
        const newImage = {
          src: data.url,
          id: data.id,
          key: data.type,
          first: data.priority === 1 || data.type === 'logo',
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

export const updateCompetition = async (dispatch, competition, fields) => {
  try {
    const { id: competitionId, contacts } = competition;
    // await clearAllAttachments(competitionId);
    // await uploadGalleryAttachments(competitionId, fields.gallery);
    // await uploadAttachments(competitionId, fields.attachments);
    await updateCabinetAndContacts(competitionId, fields, contacts.id);
    await dispatch(getCompetitionCabinet({ id: competitionId }));
  } catch (error) {
    console.error(error);
  }
};
