import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addLegalInformation } from '../../actions/mail/thunks';
import { Button, CustomAlert, DatePicker, Main } from '../../components';
import SettingProfileInfo from '../../components/setting-profile-info';
import {
  financePlaceholder,
  financePlaceholderInfo,
  nalog,
  organization,
} from '../../constants/Component';
import { px } from '../../constants/Px';
import FileUpload from '../../components/ file-upload';

export const FinanceMainPage = () => {
  const dispatch = useDispatch();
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

  const handleFileUpload = (event) => {
    event?.preventDefault();

    const formData = new FormData();
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (file.size > 5 * 1024 * 1024) {
        setError('Размер файла не должен превышать 5 Мбайт');
        return;
      }
      formData.append('files', file);
    }
    formData.append('legal_form', finaceInfo?.legal_form);
    formData.append('organization_name', finaceInfo?.organization_name);
    formData.append('tax', finaceInfo?.tax);
    formData.append('inn', finaceInfo?.inn);
    formData.append('kpp', finaceInfo?.kpp);
    formData.append('bik', finaceInfo?.bik);
    formData.append('payment_account', finaceInfo?.payment_account);
    dispatch(addLegalInformation(formData));
  };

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
    if (type?.legal_form) {
      setFinaceInfo({
        ...finaceInfo,
        legal_form: type?.legal_form,
      });
    }
  }, [type?.legal_form]);

  useEffect(() => {
    if (tax?.tax) {
      setFinaceInfo({
        ...finaceInfo,
        tax: tax?.tax,
      });
    }
  }, [tax?.tax]);

  return (
    <Main title={`Финансы`} light >
      <DatePicker
        singleItem={true}
        title='Время рассылки'
        setShow={setShow}
        show={show}
        data={id === 0 ? organization : nalog}
        setPickerValue={id === 0 ? setType : setTax}
        pickerValue={id === 0 ? type : tax}
        buttonTitle='Применить'
      />
      <form
        style={{
          marginTop: px(4),
        }}
        className='flex flex-col'
      >
        <SettingProfileInfo
          setValues={setFinaceInfo}
          placeholders={financePlaceholderInfo}
          titles={financePlaceholder}
          valuesObj={finaceInfo}
          isMarginBottom
          values={finaceInfo}
          onClick={openPicker}
        />
        <FileUpload selectedFiles={selectedFiles} setSelectedFiles={setSelectedFiles} />
        <Button
          onClick={handleFileUpload}
          borderRadius={0}
          height={60}
          className='w-full focus:outline-none focus:shadow-outline'
          style={{
            padding: `0 ${px(17)}`,
          }}
          disabled={
            selectedFiles?.length === 0 ||
            finaceInfo?.legal_form === '' ||
            finaceInfo.bik === '' ||
            finaceInfo.inn === '' ||
            finaceInfo.kpp === '' ||
            finaceInfo.payment_account === '' ||
            finaceInfo.tax === '' ||
            finaceInfo.organization_name === ''

          }
        >
          Добавить
        </Button>
      </form>
      {error && (
        <CustomAlert
          onClickButtonSubmit={handleCloseAlert}
          single
          title={'Размер файла не должен превышать 5 Мбайт'}
          buttonRightText={'Ок'}
        />
      )}
    </Main>
  );
};
