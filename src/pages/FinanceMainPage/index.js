import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFinance, getFinance } from '../../actions/finance/thunks';
import { Button, DatePicker, Main } from '../../components';
import { px } from '../../constants/Px';
import { financeSelector } from '../../selectors/finance';
import {
  financePlaceholder,
  financePlaceholderInfo,
  nalog,
  organization,
} from '../../constants/Component';
import SettingProfileInfo from '../../components/setting-profile-info';

export const FinanceMainPage = () => {
  const dispatch = useDispatch();
  const finance = useSelector(financeSelector);
  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);

  const [finaceInfo, setFinaceInfo] = useState({
    opf: finance?.opf || 'ООО',
    name: finance?.name || 'Аврора',
    nalog: finance?.nalog || '',
    inn: finance?.inn || '',
    kpp: finance?.kpp || '',
    bik: finance?.bik || '40702810127499101230',
    iban: finance?.iban || '',
    type: 'ООО',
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
        addFinance({
          opf: finance?.opf || 'ООО',
          name: finance?.name || 'Аврора',
          nalog: finance?.nalog || '',
          inn: finance?.inn || '',
          kpp: finance?.kpp || '',
          bik: finance?.bik || '40702810127499101230',
          iban: finance?.iban || '',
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

  useEffect(() => {
    dispatch(getFinance());
  }, []);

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
