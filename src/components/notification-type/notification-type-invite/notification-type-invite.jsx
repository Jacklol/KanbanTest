import { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { acceptAdmins } from '../../../actions/profile-admin/thunks/accept-admins';
import { px } from '../../../constants/Px';
import { Popup } from '../../../new-architecture/shared';

export const NotificationTypeInvite = ({ item }) => {
  const dispatch = useDispatch();

  const [showOkPopup, setShowOkPopup] = useState(false);
  const [isAccepted, setIsAccepted] = useState(item?.isAccepted);
  const notificationMessage = useMemo(
    () => ({
      message: item?.body?.message || '',
      profileName: `${item?.body?.name || ''} ${item?.body?.surname || ''}` || '',
      additionalLink: item?.additionalLink || '',
    }),
    []
  );
  const handleAcceptInvite = async additionalLink => {
    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}${additionalLink}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (error) {
      console.error('Произошла ошибка:', error.message);
    }
  };

  return (
    <div className="flex w-full flex-col items-start justify-start">
      <p className="w-full break-words">
        {notificationMessage?.message}&nbsp;{notificationMessage?.profileName}
      </p>
      <div style={{ fontSize: px(20), lineHeight: px(26) }}>
        Для подтверждения нажмите на:
        <p
          aria-hidden
          className={
            item?.isAccepted || isAccepted
              ? 'text-black'
              : 'cursor-pointer text-[#0A84FE] underline'
          }
          onClick={async () => {
            // handleAcceptInvite(item?.additionalLink);
            await dispatch(acceptAdmins({ link: item?.additionalLink.slice(1) }));
            setShowOkPopup(true);
            setIsAccepted(true);
          }}
          style={{ display: 'inline', marginLeft: px(5) }}
        >
          Ок
        </p>
        {showOkPopup && (
          <Popup
            onClose={() => setShowOkPopup(false)}
            data={{
              title: 'Поздравляем! Вы стали администратором кабинета.',
              buttonLeftText: 'Ок',
              single: true,
            }}
          />
        )}
      </div>
    </div>
  );
};
export default NotificationTypeInvite;
