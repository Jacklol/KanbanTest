import { useEffect, useState } from 'react';
import { Button, CustomAlert, Main } from '../../components';
import { px } from '../../constants/Px';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { deleteProfile } from '../../actions/profile';

export const DeleteAccountPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);
  const [futureDate, setFutureDate] = useState(new Date());

  const handleOpen = () => {
    setShowAlert(true);
  };

  const handleClose = () => {
    setShowAlert(!showAlert);
  };

  const Submit = async () => {
    try {
      await dispatch(deleteProfile());
      navigate('/');
    } catch (error) {}
  };

  useEffect(() => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 365*3);
    setFutureDate(futureDate);
  }, []);

  return (
    <Main title='Удалить личный кабинет' light lineHeight={32}>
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

      <Button style={{
        padding: `0 ${px(17)}`,
      }} className='focus:outline-none focus:shadow-outline w-full ' bgColor={'#fd0303'} height={60} marginTop={36}  borderRadius={0}>
        Удалить
      </Button>

      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={Submit}
          onClickButtonClose={handleClose}
          title={`Ваша страница удалена.Вы можете отменить операцию до: ${futureDate.toLocaleString(
            'ru',
            { hour: 'numeric', minute: 'numeric' },
          )} ${futureDate.toLocaleString('ru', {
            day: 'numeric',
            month: 'numeric',
            year: 'numeric',
          })}`}
          buttonLeftText={'Отмена'}
          buttonRightText={'Ок'}
        />
      )}
    </Main>
  );
};
