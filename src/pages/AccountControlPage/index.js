import { Main, RoundedButton, AdminManager, CustomAlert } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import user from '../../assets/images/jonnyDeph.jpg';
import { accountControlPageIcons as icons } from '../../constants/Component';
import { useEffect, useState } from 'react';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { adminsSelector } from '../../selectors/profile-admin';
import { getAdmins, deleteAdmin } from '../../actions/profile-admin';

export const AccountControl = () => {
  const [showAdmins, setShowAdmins] = useState(false);
  const [adminId, setAdminId] = useState();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [deleteReq, setDeleteReq] = useState(false);
  const admins = useSelector(adminsSelector);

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
      <p
        className='font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingRight: px(41),
        }}
      >
        Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...<u>далее</u>
      </p>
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
          src={user}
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
            Григорий Отрепьев
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: 75847575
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
            type={icons[2].type}
            width={px(icons[2].width)}
            height={px(icons[2].height)}
            viewBox={icons[2].viewBox}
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
                type={icons[1].type}
                width={px(icons[1].width)}
                height={px(icons[1].height)}
                viewBox={icons[1].viewBox}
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
                type={icons[0].type}
                width={px(icons[0].width)}
                height={px(icons[0].height)}
                viewBox={icons[0].viewBox}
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
