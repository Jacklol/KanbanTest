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

export const FinanceMainPage = () => {
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);

  const [finaceInfo, setFinaceInfo] = useState({
    legal_form:  'ООО',
    organization_name: 'Аврора',
    tax:'',
    inn:  '',
    kpp:'',
    bik: '40702810127499101230',
    payment_account: '',
  });

  const openPicker = (value) => {
    setId(value);
    if (id === 2 || id === 0) {
      setShow(true);
    }
  };

  const [type, setType] = useState({
    type: 'ООО',
  });
  console.log('type', type);
  const [tax, setTax] = useState({
    nalog: '',
  });
 

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(
        addLegalInformation({
          legal_form: finaceInfo?.legal_form || 'ООО',
          organization_name: finaceInfo?.organization_name || 'Аврора',
          tax: finaceInfo?.tax || '',
          inn: finaceInfo?.inn || '',
          kpp: finaceInfo?.kpp || '',
          bik: finaceInfo?.bik || '',
          payment_account: finaceInfo?.payment_account || '40702810127499101230',
        }),
      );
    } catch (error) {}
  };

  useEffect(() => {
    if (type?.type) {
      setFinaceInfo({
        ...finaceInfo,
        opf: type?.type,
      });
    }
  }, [type?.type]);

  useEffect(() => {
    if (tax?.nalog) {
      setFinaceInfo({
        ...finaceInfo,
        nalog: tax?.nalog,
      });
    }
  }, [tax?.nalog]);



  return (
    <Main title={`Финансы`} light backSubmit={onSubmit}>
    <p></p>
      <DatePicker
        singleItem={true}
        title='Время рассылки'
        setShow={setShow}
        show={show}
        data={id === 0 ?organization : nalog}
        setPickerValue={id === 0 ? setType : setTax}
        pickerValue={id === 0 ? type : tax}
        buttonTitle='Применить'
      />
      <div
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
      </div>
      <Button
        onClick={() => {}}
        borderRadius={0}
        height={60}
        className='w-full focus:outline-none focus:shadow-outline'
        style={{
          padding: `0 ${px(17)}`,
        }}
      >
        Добавить
      </Button>
    </Main>
  );
};
