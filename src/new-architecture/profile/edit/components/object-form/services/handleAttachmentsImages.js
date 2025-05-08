/* eslint-disable no-console */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import { urlToBlob } from '@/new-architecture/utils/blob';

import {
  addAttachment,
  deleteAttachment,
  updateAttachment,
} from '../../../../../../api/attachment';

export async function handleAttachmentsImages(oldFields, fields, setFields, id) {
  const { attachments: newAttachments = [] } = fields;
  const { attachments: oldAttachments = [] } = oldFields;

  const oldMap = new Map();
  oldAttachments.forEach(a => {
    oldMap.set(a.key, a);
  });

  const attachmentsToAdd = [];
  const attachmentsToUpdate = [];
  const attachmentsToDelete = [];

  for (const newAtt of newAttachments) {
    const currentOldAtt = oldMap.get(newAtt.key);
    console.log('currentOldAtt', currentOldAtt);

    if (!newAtt.src && currentOldAtt?.src) attachmentsToDelete.push(currentOldAtt);

    if (newAtt.src && !currentOldAtt) attachmentsToAdd.push(newAtt);

    if (
      (newAtt.src && newAtt.src.startsWith('blob:') && currentOldAtt?.src?.startsWith('https')) ||
      (newAtt.first !== currentOldAtt?.first && newAtt.first)
    ) {
      attachmentsToUpdate.push({ new: { ...newAtt, id: currentOldAtt.id }, old: currentOldAtt });
    }
  }

  console.log('oldAttachments', oldAttachments);
  console.log('newAttachments', newAttachments);

  console.log('attachmentsToAdd', attachmentsToAdd);
  console.log('attachmentsToUpdate', attachmentsToUpdate);
  console.log('attachmentsToDelete', attachmentsToDelete);

  for (const { id } of attachmentsToDelete) {
    try {
      await deleteAttachment({ id });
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
        formData.append('eventId', id);
        formData.append('type', image.key.toUpperCase());
        const { data } = await addAttachment(formData);
        const newImage = {
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${data.imageUrl}`,
          id: data.id,
          key: data.type.toLowerCase(),
          first: data.type === 'logo',
        };

        setFields(prev => ({
          ...prev,
          attachments: [...prev.attachments, newImage],
        }));
      } catch (error) {
        console.error('Ошибка при добавлении прикрепления:', error);
      }
    }
  }

  for (const { new: newImage, old } of attachmentsToUpdate) {
    if (newImage?.src) {
      try {
        const formData = new FormData();

        if (newImage.src !== old.src) formData.append('file', await urlToBlob(newImage.src));
        formData.append('priority', newImage.first ? 1 : 0);
        formData.append('eventId', id);
        formData.append('type', newImage.key.toUpperCase());

        const { data } = await updateAttachment({ id: newImage.id, data: formData });
        const resImage = {
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${data.imageUrl}`,
          id: data.id,
          key: data.type.toLowerCase(),
          first: data.type === 'logo',
        };

        setFields(prev => ({
          ...prev,
          attachments: oldAttachments.map(item => (item.key === newImage.key ? resImage : item)),
        }));
      } catch (error) {
        console.error(`Ошибка при обновлении прикрепления ${newImage.id}:`, error);
      }
    }
  }
}
