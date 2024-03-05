import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getProfileById } from '../actions/profile';
import { blockAdmin } from '../actions/profile-admin';
import avatarPlaceholder from '../assets/images/avatar-placeholder.png';
import { addLeadingZeros } from '../constants/Function';
import { px } from '../constants/Px';
import { CircleButton } from '../new-architecture/shared';
import { profileByIdSelector } from '../selectors/profile';
import { TypesIcon } from '../types/TypesIcon';
import { Switch } from './switch';

export const AdminManager = ({ className, style, admin, deleteAdmin, getId }) => {
  const dispatch = useDispatch();
  const [toggle, setToggle] = useState(false);
  const [control, setControl] = useState(false);
  const profileById = useSelector(profileByIdSelector);
  const [avatar, setAvatar] = useState();

  const handleControl = () => {
    if (admin.status === 'PENDING') setControl(!control);
  };

  const handleLock = () => {
    dispatch(blockAdmin({ profileAdminId: admin.id, status: 'BLOCKED' }));
    setControl(false);
    setToggle(false);
  };

  const handleUnlock = () => {
    dispatch(blockAdmin({ profileAdminId: admin.id, status: 'PENDING' }));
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
            className="... overflow-hidden text-ellipsis whitespace-nowrap font-normal"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              width: px(185),
            }}
          >
            {admin.name}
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
        <CircleButton
          onClick={handleControl}
          icon={{
            type: TypesIcon.ADMINCONTROL,
            viewBox: '0 0 28.47 28.47',
            width: px(28.47),
            height: px(28.47),
            fill: control && admin.status === 'PENDING' ? 'white' : '#0a84fe',
          }}
          className={`${
            control && admin.status === 'PENDING' ? '!bg-[#39ca1c] text-white' : 'text-[#0a84fe]'
          }`}
        />
        {admin.status === 'PENDING' ? (
          <CircleButton
            onClick={handleLock}
            icon={{
              type: TypesIcon.UNLOCK,
              viewBox: '0 0 21 28',
              width: px(21),
              height: px(28),
            }}
          />
        ) : (
          <CircleButton
            onClick={handleUnlock}
            icon={{
              type: TypesIcon.LOCKER,
              viewBox: '0 0 21 28',
              width: px(21),
              height: px(28),
              fill: `${admin.status === 'PENDING' ? '#0a84fe' : '#ffffff'}`,
            }}
            className="!bg-[#F81902]"
          />
        )}
        <CircleButton
          onClick={() => {
            deleteAdmin(true);
            getId(admin.id);
          }}
          icon={{
            type: TypesIcon.TRASH,
            viewBox: '0 0 20.5 25.2',
            width: px(20.5),
            height: px(25.2),
          }}
          className="bg-[#F81902]"
        />
      </div>
      {control && admin.status === 'PENDING' && (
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
