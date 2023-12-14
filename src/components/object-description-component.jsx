import React, { useState } from 'react';
import { objectDescriptionPageData, timeDate } from '../constants/Component';
import { px } from '../constants/Px';
import ObjectNameObjectDescriptionPage from './object-name-object-description-page';
import GalleryObjectDescriptionPage from './gallery-object-description-page';
import RulesObjectDescriptionPage from './rules-object-description-page';
import MapsObjectDescriptionPage from './maps-object-description-page';
import ContactsObjectDescriptionPage from './contacts-object-description-page';
import RoundedButton from './rounded-button';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import DatePicker from './date-picker';
import HeaderColorBack from './header-colorback';
import { updateContacts } from '../actions/contacts';
import { debounce } from 'lodash';
import { useDispatch } from 'react-redux';

export const ObjectDescriptionComponent = ({setTimePhone1,setEndTimePhone1,setTimePhone2,
                                             setEndTimePhone2,timePhone1,endTimePhone1,timePhone2,endTimePhone2,
                                            scrollActive,data,contacts
}) => {
  const dispatch = useDispatch();
  const [id, setId] = useState(null);
  const [isPeriod, setIsPeriod] = useState('');
  const [show, setShow] = useState(false);

  const [inputsData, setInputsData] = useState({
    objectName: data?.name,
    objectDescription: data?.description,
    objectRules: '',
    country: contacts?.country,
    region: contacts?.region,
    area: contacts?.district,
    city: '',
    street: contacts?.street,
    phone1: contacts?.mainPhone,
    phone2: contacts?.secondaryPhone,
    email: contacts?.email,
    whatsApp: contacts?.whatsAppLink,
    telegram: contacts?.telegramLink ,
    viber: contacts?.viberLink ,
    geo: contacts?.coordinates.map((item) => item),
    network: contacts?.socialPageLink,
    webPage1: contacts?.websiteLink,
    webPage2: '',
    accountId: contacts?.eventId,
  });
  const UpdatedData = () => {
    dispatch(
      updateContacts({
        id: 16,
        contactsData: {
          country: inputsData?.country ,
          region: inputsData?.region,
          district: inputsData?.area,
          street: inputsData?.street,
          building: '',
          mainPhone: inputsData?.phone1,
          mainPhoneStartTime: timePhone1?.hour,
          mainPhoneEndTime: endTimePhone1?.hour,
          secondaryPhone: inputsData?.phone2,
          secondaryPhoneStartTime: timePhone2?.hour,
          secondaryPhoneEndTime: endTimePhone2?.hour,
          email: inputsData?.email,
          whatsAppLink: inputsData?.whatsApp,
          telegramLink: inputsData?.telegram,
          viberLink: inputsData?.viber,
          socialPageLink: inputsData?.network,
          websiteLink: inputsData?.webPage1,
          coordinates: inputsData?.geo,
        },
      }),
    );
  };

  const update = debounce(UpdatedData, 3000);

  const handleInputChange = (key, value) => {
    setInputsData((prevInputs) => ({
      ...prevInputs,
      [key]: value,
    }));
    update();
  };
  const openPicker = (id, label) => {
    setId(id);
    setIsPeriod(label);
    setShow(true);
  };

  const handleClear = () => {
    setInputsData({ objectName: '',
      objectDescription: '',
      objectRules: '',
      country: '',
      region: '',
      area: '',
      city: '',
      street: '',
      phone1: '',
      phone2: '',
      email: '',
      whatsApp: '',
      telegram: '',
      viber: '',
      geo: '',
      network: '',
      webPage1: '',
      webPage2: '',
      accountId: '', });
    setTimePhone1({
      hour: 'Время.',
    });
    setTimePhone2({
      hour: 'Время.',
    });
    setEndTimePhone2({
      hour: 'Период',
    });
    setEndTimePhone1({
      hour: 'Период',
    });

  };

  return (
    <div className='search-menu-item-filter-container'>
      <DatePicker
        singleItem={true}
        title='Время. Период'
        setShow={setShow}
        show={show}
        data={timeDate}
        setPickerValue={
          id === 6 && isPeriod === 'start'
            ? setTimePhone1
            : id === 6 && isPeriod === 'end'
              ? setEndTimePhone1
              : id === 7 && isPeriod === 'start'
                ? setTimePhone2
                : id === 7 && isPeriod === 'end'
                  ? setEndTimePhone2
                  : () => {}
        }
        pickerValue={
          id === 6 && isPeriod === 'start'
            ? timePhone1
            : id === 6 && isPeriod === 'end'
              ? endTimePhone1
              : id === 7 && isPeriod === 'start'
                ? timePhone2
                : id === 7 && isPeriod === 'end'
                  ? endTimePhone2
                  : ''
        }
        buttonTitle='Применить'
      />
      <HeaderColorBack onClick={() => {}} />
      <div id='scroll' className='search-menu-item-filter-overflow '>
        <div
          style={{
            padding: `${px(20)} ${px(15)} ${px(18)} ${px(15)}`,
          }}
          className='flex flex-col '
        >
          <ObjectNameObjectDescriptionPage
            setInputsData={setInputsData}
            inputsData={inputsData}
          />

          <GalleryObjectDescriptionPage />

          <RulesObjectDescriptionPage setInputsData={setInputsData} inputsData={inputsData} />

          <MapsObjectDescriptionPage />

          <ContactsObjectDescriptionPage
            inputsData={inputsData}
            endTimePhone1={endTimePhone1}
            endTimePhone2={endTimePhone2}
            timePhone1={timePhone1}
            handleInputChange={handleInputChange}
            timePhone2={timePhone2}
            openPicker={openPicker}
          />

          <div
            className={`bottom_overlay-buttons ${
              scrollActive ? 'scroll-active' : 'scroll-no-active'
            }`}
          >
            {
              <RoundedButton onClick={handleClear} bgShadow>
                <Icon
                  type={TypesIcon.ROUNDEDRETURN}
                  viewBox='0 0 28.451 26.164'
                  width={px(28.451)}
                  height={px(26.164)}
                />
              </RoundedButton>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ObjectDescriptionComponent;