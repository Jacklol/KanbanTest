import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addLegalInformation } from '../../actions/mail/thunks';
import { Button, DatePicker, Main } from '../../components';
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

  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);

  const [finaceInfo, setFinaceInfo] = useState({
    legal_form: '',
    organization_name: '',
    tax: '',
    inn: '',
    kpp: '',
    bik: '',
    payment_account: '',
  });
  console.log('finaceInfo', finaceInfo);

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

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(
        addLegalInformation({
          legal_form: finaceInfo?.legal_form,
          organization_name: finaceInfo?.organization_name,
          tax: finaceInfo?.tax,
          inn: finaceInfo?.inn,
          kpp: finaceInfo?.kpp,
          bik: finaceInfo?.bik,
          payment_account: finaceInfo?.payment_account,
        }),
      );
    } catch (error) {}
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
    <Main title={`Финансы`} light backSubmit={onSubmit}>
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
        onSubmit={onSubmit}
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
        <FileUpload/>
        <Button
          type='submit'
          borderRadius={0}
          height={60}
          className='w-full focus:outline-none focus:shadow-outline'
          style={{
            padding: `0 ${px(17)}`,
          }}
        >
          Добавить
        </Button>
      </form>
    </Main>
  );
};
