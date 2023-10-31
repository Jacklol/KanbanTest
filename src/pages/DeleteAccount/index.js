import { useState } from 'react';
import { Main } from '../../components';
import CustomAlert from '../../components/CustomAlert';
import { px } from '../../constants/Px';
import { useNavigate } from 'react-router';

export const DeleteAccountPage = () => {
  const navigate = useNavigate()
   const [showAlert, setShowAlert] = useState(false)
   

   const handleOpen=()=>{
    setShowAlert(true)
   }

   const handleClose=()=>{
    setShowAlert(!showAlert)
   }

   const handleNavigate = ()=>{
    navigate('/')
   }
   console.log('')
  return (
    <Main title='Удалить личный кабинет'>

      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
        
        }}
        className='font-normal'
      >
        Удалив личный кабинет ваши данные исчезнут через 30 дней. До окончания этого периода вы
        можете отменить операцию просто войдя в свою учетную запись. Личный кабинет можно удалить
        только после закрытия или смены управляющего в кабинетах объектов или услуг при наличии
      </p>

      <button
      style={{
        height: px(60),
        marginTop:px(36),
        width: '100%',
        padding: `0 ${px(17)}`,
        fontSize: px(20),
        lineHeight: px(26),
      }}
      onClick={handleOpen}
       className='bg-[#FD0303] text-white   focus:outline-none focus:shadow-outline'>
        Удалить
      </button>

      {showAlert && (
            <CustomAlert
              onClickButtonSubmit={handleNavigate}
              onClickButtonClose={handleClose}
              title={'Ваша страница удалена.Вы можете отменить операцию до: 06:00 26.07.22'}
              buttonLeftText={'Отмена'}
              buttonRightText={'Ок'}
            />
          )}
    </Main>
  );
};
