import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Main } from '../../components';
import { px } from '../../constants/Px/index';
import { getNotification } from '../../actions/notification';
import { notificationSelector } from '../../selectors/notification';


export const NotificationsPage = () => {
  const dispatch = useDispatch();
  const notification = useSelector(notificationSelector);
  console.log('notification', notification);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);
  const [error, setError] = useState('');

  const [finaceInfo, setFinaceInfo] = useState({
    legal_form: '',
    organization_name: '',
    tax: '',
    inn: '',
    kpp: '',
    bik: '',
    payment_account: '',
  });

  const openPicker = (value) => {
    setId(value);
    if (value === 2 || value === 0) {
      setShow(true);
    }
  };

  const [type, setType] = useState({
    legal_form: '',
  });

  const [tax, setTax] = useState({
    tax: '',
  });

  const handleCloseAlert = () => {
    setError(false);
  };

  useEffect(() => {
 
      dispatch(getNotification());
    
  }, []);

  return (
    <Main title={`Финансы`} light>
      <div className='flex'>
        <div
          style={{
            width: px(51),
            paddingTop: px(5),
            paddingBottom: px(14),
          }}
          className='flex flex-col justify-between'
        >      
          <div>
            <p style={{ fontSize: px(15), lineHeight: px(20) }}>09:20</p>
          </div>
          {/* <img
              alt='avatar'
              style={{
                width: px(40),
                height: px(40),
                borderRadius: px(40),
              }}
              // src={`${process.env.REACT_APP_STATIC_URL}${profile?.profileImage?.url}`}
            /> */}
        </div>
        <div className='flex flex-1 bg-[#F7F9FC] rounded-[10px]'>
          <p>
            Поздравляю! Теперь я часть большого сообщества БРОНИРУЙ и ИГРАЙ. Вместе мы создаем
            будущее. Как насчет ответить мне в этом чате
          </p>
        </div>
      </div>
    </Main>
  );
};
