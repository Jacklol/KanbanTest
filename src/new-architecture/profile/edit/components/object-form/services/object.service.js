/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import { getEvent as getEventAction } from '../../../../../../actions/event';
import {
  addAttachment,
  deleteAttachment,
  updateAttachment,
} from '../../../../../../api/attachment';
import { updateContacts } from '../../../../../../api/contacts';
import { getEvent, updateEvent } from '../../../../../../api/event';
import { urlToBlob } from '../../../../../utils/blob';

async function handleAttachments(defaultObject, fields, setFields) {
  const {
    data: { EventAttachment: oldAttachments },
  } = await getEvent({ id: defaultObject?.id });

  const newAttachments =
    [
      ...(fields?.attachments || []),
      ...(fields.gallery.map(att => ({ ...att, type: 'GALLERY', id: att.id })) || []),
    ] || [];

  const oldMap = new Map();
  oldAttachments.forEach(a => {
    oldMap.set(a.type === 'GALLERY' ? a.id : a.type, a);
  });

  const attachmentsToAdd = [];
  const attachmentsToUpdate = [];
  const attachmentsToDelete = [];

  for (const newAtt of newAttachments) {
    const currentOldAtt = oldMap.get(newAtt.id);

    if (!newAtt.src && currentOldAtt?.imageUrl) {
      attachmentsToDelete.push(currentOldAtt);
    }
    if (newAtt.src && !currentOldAtt?.imageUrl) {
      if (newAtt.src && newAtt.src.startsWith('blob:') && !currentOldAtt?.imageUrl) {
        attachmentsToAdd.push(newAtt);
      }
      if (
        newAtt.src &&
        newAtt.src.startsWith('blob:') &&
        currentOldAtt?.imageUrl?.startsWith('/uploads/')
      ) {
        attachmentsToUpdate.push({ ...newAtt, id: currentOldAtt.id });
      }
    }
  }

  console.log('newAtt', newAttachments);
  console.log('oldAtt', oldAttachments);
  console.log('updateAtt', attachmentsToUpdate);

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
      await deleteAttachment({ id });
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
        formData.append('eventId', defaultObject?.id);
        formData.append('type', image?.type || image.key.toUpperCase());
        const { data } = await addAttachment(formData);
        const newImage = {
          src: data.imageUrl,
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
        formData.append('eventId', defaultObject?.id);
        formData.append(
          'type',
          typeof image?.key === 'number' ? 'GALLERY' : image.key.toUpperCase(),
        );

        const { data } = await updateAttachment({ id: image.id, data: formData });
        const newImage = {
          src: data.imageUrl,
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

async function updateEventData(object, fields) {
  try {
    await updateEvent({
      dataObj: {
        name: fields?.name,
        description: fields?.description,
        eventType: object?.eventType,
        discipline: object?.discipline,
        discount: object?.discount,
        direction: object?.direction,
        ball: object?.ball,
        participant: object?.participant,
        price: object?.price,
        service: object?.service,
        standing: object?.standing,
        tournament: object?.tournament,
        coordinates: object?.coordinates,
        country: object?.country,
        region: object?.region,
        blockMessage: object?.blockMessage,
      },
      id: object?.id,
    });
  } catch (error) {
    console.error('Ошибка при обновлении данных события:', error);
  }
}

async function updateContactsData(object, fields) {
  try {
    await updateContacts({
      id: object?.EventContact?.id,
      contactsData: {
        country: fields?.contacts?.country,
        region: fields?.contacts?.region,
        district: fields?.contacts?.district,
        street: fields?.contacts?.street,
        town: fields?.contacts?.town,
        termsAndRules: fields?.termsAndRules,
        mainPhone: fields?.contacts?.mainPhone,
        mainPhoneStartTime: fields?.contacts?.mainPhoneStartTime,
        mainPhoneEndTime: fields?.contacts?.mainPhoneEndTime,
        secondaryPhone: fields?.contacts?.secondaryPhone,
        secondaryPhoneStartTime: fields?.contacts?.secondaryPhoneStartTime,
        secondaryPhoneEndTime: fields?.contacts?.secondaryPhoneEndTime,
        email: fields?.contacts?.email,
        whatsAppLink: fields?.contacts?.whatsAppLink,
        telegramLink: fields?.contacts?.telegramLink,
        viberLink: fields?.contacts?.viberLink,
        socialPageLink: fields?.contacts?.socialPageLink,
        websiteLink: fields?.contacts?.websiteLink,
        secondaryWebsiteLink: fields?.contacts?.secondaryWebsiteLink,
        coordinates: fields?.contacts?.coordinates?.split(',')?.map(i => i.trim()),
      },
    });
  } catch (error) {
    console.error('Ошибка при обновлении контактов:', error);
  }
}

const updateProfile = async (dispatch, object, fields) => {
  try {
    await updateEventData(object, fields);
    await updateContactsData(object, fields);
    await dispatch(getEventAction({ id: object?.id }));
  } catch (error) {
    console.error('Ошибка при обновлении профиля:', error);
  }
};

export { handleAttachments, updateContactsData, updateEventData, updateProfile };
