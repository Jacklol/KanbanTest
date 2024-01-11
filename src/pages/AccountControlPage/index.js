import { Main, RoundedButton, AdminManager, CustomAlert } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import user from '../../assets/images/jonnyDeph.jpg';
import { useEffect, useState } from 'react';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { adminsSelector } from '../../selectors/profile-admin';
import { getAdmins, deleteAdmin } from '../../actions/profile-admin';
import { profileSelector, profileByIdSelector } from '../../selectors/profile';
import { getProfileById } from '../../actions/profile';

export const AccountControl = () => {
  const [showAdmins, setShowAdmins] = useState(false);
  const [adminId, setAdminId] = useState();
  const [expand, setExpand] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [deleteReq, setDeleteReq] = useState(false);
  const admins = useSelector(adminsSelector);
  const profile = useSelector(profileSelector);
  const profileById = useSelector(profileByIdSelector);

  const handleShowAdmins = () => {
    setShowAdmins(!showAdmins);
  };

  const addAdmin = () => {
    navigate('/add-administrator');
  };

  const removeAdmin = () => {
    dispatch(deleteAdmin({ profileAdminId: adminId }));
  }

  useEffect(() => {
    dispatch(getAdmins());
  }, []);

  return (
    <Main title='Управление кабинетом' light lineHeight={32}>
      <div style={{ paddingRight: px(41) }}>
        {expand ? <p
          className="font-normal"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
        Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками Управляйте
        кабинетом, объектами и услугами вместе с друзьями или сотрудниками Управляйте кабинетом,
        объектами и услугами вместе с друзьями или сотрудниками <u onClick={() => setExpand(!expand)}>скрыть</u>
        </p> :
        <p
          className="font-normal line-clamp-3"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками... <u onClick={() => setExpand(!expand)}>далее</u>
        </p>}
      </div>
      
      <p
        className='text-[#0a84fe] font-normal'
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
        className='flex flex-row'
        style={{
          paddingBottom: px(10),
          gap: px(10),
        }}
      >
        <img
          className='rounded-[50%]'
          src={`${process.env.REACT_APP_STATIC_URL}${profile?.avatar?.url}`}
          alt='user'
          style={{
            height: px(60),
            width: px(60),
          }}
        />
        <div>
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {profile?.name}
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: {profile?.id}
          </p>
          <p
            className='font-normal'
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
        className='flex flex-row '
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
            viewBox={'0 0 39.58 25.131'}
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
          <div className=' w-full relative   '>
            <div
              className=' absolute flex justify-center items-center'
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
                viewBox={'0 0 19.785 19.785'}
              />
            </div>
            <div
              className=' absolute flex justify-center items-center '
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
                viewBox={'0 0 20.226 23.012'}
              />
            </div>
          </div>
        </RoundedButton>
      </div>
      {showAdmins && (
        <>
          <div className='flex items-center gap-[22px] mb-[21px]'>
            <div>
              <Icon
                type={TypesIcon.ADMINLIST}
                width={px(26.1)}
                height={px(34.8)}
                viewBox='0 0 26.1 34.8'
              />
            </div>
            <p className='text-[20px] leading-[26px] font-normal'>Администраторы</p>
          </div>
          {admins?.map((item, index, array) => (
            <AdminManager
              deleteAdmin={setDeleteReq}
              getId = {setAdminId}
              admin={item}
              key={item.name}
              className={index === array.length - 1 ? 'mb-[22px]' : 'mb-[33.5px] pb-[45.5px]'}
              style={{
                borderBottom: index === array.length - 1 ? 'none' : '1px solid rgba(0, 0, 0, 0.3)',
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
          title={'Вы уверены, что хотите удалить администратора'}
          buttonLeftText={'Отмена'}
          buttonRightText={'Удалить'}
        >
        </CustomAlert>
      )}
      {/* {submit && (
        <CustomAlert
          onClickButtonSubmit={() => setSubmit(false)}

          title={'Временно'}
          single
          buttonRightText={'Ок'}
        />
      )} */}

    </Main>
  );
};
