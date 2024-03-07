import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { blockEventAdmin } from '../actions/event/thunks/block-event-admin';
import { getProfileById } from '../actions/profile';
import { blockAdmin } from '../actions/profile-admin';
import avatarPlaceholder from '../assets/images/avatar-placeholder.png';
import { addLeadingZeros } from '../constants/Function';
import { px } from '../constants/Px';
import { authActiveType } from '../selectors/auth';
import { profileByIdSelector } from '../selectors/profile';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { RoundedButton } from './rounded-button';
import { Switch } from './switch';
import { useProfile } from '../new-architecture/profile/hooks';
import { getEventAdmins } from '../actions/event-admin/thunks';
import { getEvent } from '../actions/event';

export const AdminManager = ({ className, style, admin, deleteAdmin, getId }) => {
  const dispatch = useDispatch();
  const [toggle, setToggle] = useState(false);
  const [control, setControl] = useState(false);
  const profileById = useSelector(profileByIdSelector);
  const [avatar, setAvatar] = useState();
  const activeType = useSelector(authActiveType);

  const handleControl = () => {
    if (admin.status === 'ACTIVE' || admin.eventAdminStatus === 'ACTIVE') setControl(!control);
  };

  const handleLock = async () => {
    await dispatch(
      activeType === 'object' || activeType === 'administeredObject'
        ? blockEventAdmin({ eventAdminId: admin.id, data: { status: 'BLOCKED', name: admin.name } })
        : blockAdmin({ profileAdminId: admin.id, status: 'BLOCKED' }),
    );
    setControl(false);
    setToggle(false);
    if (activeType === 'object') dispatch(getEvent({ id: admin?.eventId }));
  };

  const handleUnlock = async () => {
    await dispatch(
      activeType === 'object' || activeType === 'administeredObject'
        ? blockEventAdmin({ eventAdminId: admin.id, data: { status: 'ACTIVE', name: admin.name } })
        : blockAdmin({ profileAdminId: admin.id, status: 'ACTIVE' }),
    );
    if (activeType === 'object') dispatch(getEvent({ id: admin?.eventId }));
  };

  useEffect(() => {
    dispatch(getProfileById({ id: admin?.adminId })).then(res =>
      setAvatar(res?.payload?.data?.avatar?.url),
    );
  }, []);

  return (
    <div className={className} style={style}>
      <div
        className="flex flex-row"
        style={{
          paddingBottom: px(10),
          gap: px(10),
        }}
      >
        <img
          className="rounded-[50%]"
          src={avatar ? `${process.env.REACT_APP_STATIC_URL}${avatar}` : avatarPlaceholder}
          alt="user"
          style={{
            height: px(60),
            width: px(60),
          }}
        />
        <div>
          <p
            className="... overflow-hidden text-ellipsis font-normal whitespace-nowrap"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              width: px(185),
            }}
          >
            {admin.admin.name}
          </p>
          <p
            className="font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: {addLeadingZeros(admin.adminId)}
          </p>
          <p
            className="font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            {admin.name}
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
          disabled
          bgShadow
          onClick={handleControl}
          style={{
            height: px(60),
            width: px(60),
            backgroundColor: `${control && (admin.status === 'ACTIVE' || admin.eventAdminStatus === 'ACTIVE') ? '#39CA1C' : 'white'}`,
          }}
        >
          <Icon
            type={TypesIcon.ADMINCONTROL}
            width={px(28.47)}
            height={px(28.47)}
            viewBox="0 0 28.47 28.47"
            fill={`${control && (admin.status === 'ACTIVE' || admin.eventAdminStatus === 'ACTIVE') ? 'white' : '#0a84fe'}`}
          />
        </RoundedButton>
        {(admin.status === 'ACTIVE' || admin.eventAdminStatus === 'ACTIVE') ? (
          <RoundedButton
            onClick={handleLock}
            bgShadow
            style={{
              height: px(60),
              width: px(60),
            }}
          >
            <Icon type={TypesIcon.UNLOCK} width={px(21)} height={px(28)} viewBox="0 0 21 28" />
          </RoundedButton>
        ) : (
          <RoundedButton
            onClick={handleUnlock}
            bgShadow
            style={{
              backgroundColor: '#F81902',
              height: px(60),
              width: px(60),
            }}
          >
            <Icon type={TypesIcon.LOCKER} width={px(21)} height={px(28)} viewBox="0 0 21 28" />
          </RoundedButton>
        )}
        <RoundedButton
          onClick={() => {
            deleteAdmin(true);
            getId(admin.id);
          }}
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
        >
          <Icon type={TypesIcon.TRASH} width={px(20.5)} height={px(25.2)} viewBox="0 0 20.5 25.2" />
        </RoundedButton>
      </div>
      {control && (admin.status === 'ACTIVE' || admin.eventAdminStatus === 'ACTIVE') && (
        <div>
          <p
            style={{
              paddingLeft: px(48),
              lineHeight: px(26),
              fontSize: px(20),
              fontWeight: 'normal',
            }}
          >
            Доступ к управлению
          </p>
          <p
            style={{
              marginBottom: px(24),
              paddingLeft: px(49),
              lineHeight: px(20),
              fontSize: px(15),
              fontWeight: 'normal',
            }}
          >
            Делегирование полномочий
          </p>
          <div
            className="flex items-center"
            style={{
              gap: px(17),
            }}
          >
            <div>
              <p
                style={{
                  lineHeight: px(26),
                  fontSize: px(20),
                  fontWeight: 'normal',
                }}
              >
                Все кабинеты
              </p>
              <p
                style={{
                  lineHeight: px(20),
                  fontSize: px(15),
                  fontWeight: 'normal',
                }}
              >
                Вносить изменения, управлять
              </p>
            </div>
            <div>
              <Switch toggle setToggle={setToggle} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
