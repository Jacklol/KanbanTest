export const getClubCardData = (cardHolderId, data, attachmentTypes) => {
  const isHolder = Boolean(cardHolderId);
  const holderProfile = cardHolderId?.profile;
  const cardData = isHolder ? data : data?.card;
  const eventAttachment = cardData?.event?.EventAttachment?.find(
    attachment => attachment.type === attachmentTypes.LOGO,
  );

  return {
    holderId: isHolder ? `ID: ${cardHolderId.profileId || ''}` : '',
    cardIdToShow: cardHolderId?.id || data?.id,
    cardId: cardHolderId?.id || data?.id,
    logoUrl: eventAttachment?.imageUrl || '',
    cardDiscount: `${cardData?.cardDiscount || 0}%`,
    profileName:
      `${holderProfile?.name || data?.profile?.name || ''} ${holderProfile?.surname || data?.profile?.surname || ''}`.trim(),
    openUntill: cardHolderId?.openUntill || data?.openUntill,
    activeDate: cardHolderId?.activeDate || cardData?.activeDate,
    cardName: cardData?.name || '',
    imageUrl: cardData?.image?.url || '',
    receiptConditions: data?.card?.receiptConditions,
    cardPaymentType: data?.card?.cardPaymentType,
    generalInformation: data?.card?.generalInformation,
    agreement: data?.card?.agreement,
    applicationScope: data?.card?.applicationScope,
    useTerms: data?.card?.useTerms,
    eventId: cardHolderId?.eventId || data?.card?.eventId,
    message: cardHolderId?.message || '',
    blockedUntill: cardHolderId?.blockedUntill || data?.card?.blockedUntill,
    deletedAt: cardHolderId?.deletedAt || data?.card?.deletedAt,
    status: cardHolderId?.status || data?.status,
    contacts: cardData?.event?.EventContact,
    people: cardData?.people,
  };
};
