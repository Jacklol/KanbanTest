import React, { useEffect, useRef, useState } from 'react';
import {
  DatePicker,
  HeaderColorBack,
} from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import RoundedButton from '../../components/rounded-button';
import { useLocation } from 'react-router';
import {
  objectDescriptionPageData,
  timeDate,
} from '../../constants/Component';
import ObjectNameObjectDescriptionPage from '../../components/object-name-object-description-page';
import GalleryObjectDescriptionPage from '../../components/gallery-object-description-page';
import RulesObjectDescriptionPage from '../../components/rules-object-description-page';
import MapsObjectDescriptionPage from '../../components/maps-object-description-page';
import ContactsObjectDescriptionPage from '../../components/contacts-object-description-page';
import { useDispatch, useSelector } from 'react-redux';
import { eventObjectSelector } from '../../selectors/event';
import { getEvent } from '../../actions/event';

export const ObjectDescriptionPage = () => {
  const [inputsData, setInputsData] = useState(objectDescriptionPageData);
  const prevScrollTop = useRef(0);
  const { pathname } = useLocation();
  const [scrollActive, setScrollActive] = useState(true);
  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);
  const dispatch = useDispatch();

  const [timePhone1, setTimePhone1] = useState({
    hour: 'Время.',
  });
  const [endTimePhone1, setEndTimePhone1] = useState({
    hour: 'Период',
  });

  const [timePhone2, setTimePhone2] = useState({
    hour: 'Время.',
  });
  const [endTimePhone2, setEndTimePhone2] = useState({
    hour: 'Период',
  });

  const [isPeriod, setIsPeriod] = useState('');



  const p = useSelector(eventObjectSelector);



  console.log(p);

useEffect(()=>{dispatch(getEvent({id:16}))
  console.log('jhbjhh')},[p?.id])






  const handleClear = () => {
    setInputsData(objectDescriptionPageData);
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

  const handleInputChange = (key, value) => {
    setInputsData((prevInputs) => ({
      ...prevInputs,
      [key]: value,
    }));
  };

  const openPicker = (id, label) => {
    setId(id);
    setIsPeriod(label);
    setShow(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('scroll');
      const scrollTop = element.scrollTop;
      const height = element.scrollHeight - element.clientHeight - 150;
      if (scrollTop > height || scrollTop > prevScrollTop.current) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;
    };
    const element = document.getElementById('scroll');
    element.addEventListener('scroll', handleScroll);
    return () => element.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);


  // async function y (){
  //   const response = await axios.get(`http://localhost:3001/api/event/${16}`)
  //   console.log(response);
  // }
  //
  // y()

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
          <ObjectNameObjectDescriptionPage setInputsData={setInputsData} inputsData={inputsData} />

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
