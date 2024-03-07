import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { deleteEventAdmin } from '../../actions/event-admin/thunks';
import { getProfile } from '../../actions/profile';
import { deleteAdmin, getAdmins } from '../../actions/profile-admin';
import avatarPlaceholder from '../../assets/images/avatar-placeholder.png';
import { AdminManager, CustomAlert, Main, RoundedButton, TruncatedText } from '../../components';
import { Icon } from '../../components/Icon';
import { addLeadingZeros } from '../../constants/Function';
import { px } from '../../constants/Px';
import { authActiveIdSelector, authActiveType } from '../../selectors/auth';
import { eventObjectSelector } from '../../selectors/get-event';
import { profileSelector } from '../../selectors/profile';
import { adminsSelector } from '../../selectors/profile-admin';
import { TypesIcon } from '../../types/TypesIcon';
import { getEvent } from '../../actions/event';

export const AccountControl = () => {
  const [showAdmins, setShowAdmins] = useState(false);
  const [adminId, setAdminId] = useState();
  const [expand, setExpand] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [deleteReq, setDeleteReq] = useState(false);
  const profile = useSelector(profileSelector);
  const activeId = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);
  const event = useSelector(eventObjectSelector);
  const adm = useSelector(adminsSelector);
  const admins = activeType === 'object' ? event?.EventAdmin : adm;
  console.log(admins);
  const linkToMenu =
    activeId === 100_000_000 || activeId === undefined ? '/profile' : '/user-object';

  const handleShowAdmins = () => {
    setShowAdmins(!showAdmins);
  };

  const addAdmin = () => {
    navigate('/add-administrator');
  };

  const removeAdmin = async () => {
    await dispatch(
      activeType === 'object'
        ? deleteEventAdmin({ profileAdminId: adminId })
        : deleteAdmin({ profileAdminId: adminId }),
    );
    if (activeType === 'object') dispatch(getEvent({ id: activeId }));
  };
  useEffect(() => {
    dispatch(getProfile());
  }, []);
  useEffect(() => {
    dispatch(getAdmins());
  }, []);

  return (
    <Main title="Управление кабинетом" light lineHeight={32}>
      <TruncatedText
        data={{
          textBefore:
            'Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...',
          textAfter:
            'Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...',
          lines: 2,
        }}
      />
      <p
        className="font-normal text-[#0a84fe]"
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingTop: px(13),
          paddingBottom: px(33),
        }}
      >
        Пригласить для общего управления
      </p>
      <div
        className="flex flex-row"
        style={{
          paddingBottom: px(10),
          gap: px(10),
        }}
      >
        <img
          className="rounded-[50%]"
          src={
            activeType === 'object'
              ? event?.EventAttachment?.find(item => item.type === 'LOGO')
                ? `${process.env.REACT_APP_STATIC_URL}${
                    event?.EventAttachment?.find(item => item.type === 'LOGO').imageUrl
                  }`
                : avatarPlaceholder
              : profile?.avatar?.url
                ? `${process.env.REACT_APP_STATIC_URL}${profile?.avatar?.url}`
                : avatarPlaceholder
          }
          alt="user"
          style={{
            height: px(60),
            width: px(60),
          }}
        />
        <div>
          <p
            className="... overflow-hidden text-ellipsis whitespace-nowrap font-normal"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              width: px(185),
            }}
          >
            {activeType === 'object' ? event?.name : profile?.name}
          </p>
          <p
            className="font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: {activeId === 100_000_000 || activeId === undefined ? profile?.id : activeId}
          </p>
          <p
            className="font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            Управляющий
          </p>
        </div>
      </div>
      <div
        className="flex flex-row "
        style={{
          gap: px(10),
          marginBottom: px(28),
        }}
      >
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
            backgroundColor: `${showAdmins ? '#39CA1C' : 'white'}`,
          }}
          onClick={handleShowAdmins}
        >
          <Icon
            fill={`${showAdmins ? 'white' : 'black'}`}
            type={TypesIcon.PEOPLES}
            width={px(39.58)}
            height={px(25.131)}
            viewBox="0 0 39.58 25.131"
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
          onClick={addAdmin}
        >
          <div className="relative w-full">
            <div
              className="absolute flex items-center justify-center"
              style={{
                top: 0,
                bottom: 0,
                left: px(12),
              }}
            >
              <Icon
                type={TypesIcon.PLUS}
                width={px(19.785)}
                height={px(19.785)}
                viewBox="0 0 19.785 19.785"
              />
            </div>
            <div
              className="absolute flex items-center justify-center"
              style={{
                top: 0,
                bottom: 0,
                right: px(12),
              }}
            >
              <Icon
                type={TypesIcon.PERSON}
                width={px(20.226)}
                height={px(23.012)}
                viewBox="0 0 20.226 23.012"
              />
            </div>
          </div>
        </RoundedButton>
      </div>
      {showAdmins && (
        <>
          <div className="mb-[21px] flex items-center gap-[22px]">
            <div>
              <Icon
                type={TypesIcon.ADMINLIST}
                width={px(26.1)}
                height={px(34.8)}
                viewBox="0 0 26.1 34.8"
              />
            </div>
            <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Администраторы
            </p>
          </div>
          {admins
            ?.slice()
            ?.sort((a, b) => a.id - b.id)
            ?.map((item, index, array) => (
              <AdminManager
                deleteAdmin={setDeleteReq}
                getId={setAdminId}
                admin={item}
                key={item.name}
                className={index === array.length - 1 ? 'mb-[22px]' : 'mb-[33.5px] pb-[45.5px]'}
                style={{
                  borderBottom:
                    index === array.length - 1 ? 'none' : '1px solid rgba(0, 0, 0, 0.3)',
                }}
              />
            ))}
        </>
      )}
      {deleteReq && (
        <CustomAlert
          onClickButtonSubmit={() => {
            removeAdmin();
            setDeleteReq(false);
          }}
          onClickButtonClose={() => setDeleteReq(false)}
          title="Вы уверены, что хотите удалить администратора"
          buttonLeftText="Отмена"
          buttonRightText="Удалить"
        />
      )}
    </Main>
  );
};
