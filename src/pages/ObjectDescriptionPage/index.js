import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { eventObjectSelector } from '../../selectors/get-event';
import { getEvent } from '../../actions/event';
import { getContacts } from '../../actions/contacts';
import { contactsSelector } from '../../selectors/contacts';
import ObjectDescriptionComponent from '../../components/object-description-component';

export const ObjectDescriptionPage = () => {
  const prevScrollTop = useRef(0);
  const { pathname } = useLocation();
  const [scrollActive, setScrollActive] = useState(true);

  const dispatch = useDispatch();
  const data = useSelector(eventObjectSelector);
  const contacts = useSelector(contactsSelector);

  const [timePhone1, setTimePhone1] = useState({
    hour: data?.mainPhoneStartTime || 'Время.',
  });
  const [endTimePhone1, setEndTimePhone1] = useState({
    hour: data?.mainPhoneEndTime || 'Период',
  });

  const [timePhone2, setTimePhone2] = useState({
    hour: data?.secondaryPhoneStartTime || 'Время.',
  });
  const [endTimePhone2, setEndTimePhone2] = useState({
    hour: data?.secondaryPhoneEndTime || 'Период',
  });

  useEffect(() => {
    dispatch(getContacts({ id: 16 }));
    dispatch(getEvent({ id: 16 }));
  }, []);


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
    const element = document?.getElementById('scroll');
    element?.addEventListener('scroll', handleScroll);
    return () => element?.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {(data && contacts) &&
        <ObjectDescriptionComponent
          data={data}
          contacts={contacts}
          setTimePhone1={setTimePhone1}
          timePhone2={timePhone2}
          timePhone1={timePhone1}
          endTimePhone2={endTimePhone2}
          endTimePhone1={endTimePhone1}
          scrollActive={scrollActive}
          setEndTimePhone1={setEndTimePhone1}
          setEndTimePhone2={setEndTimePhone2}
          setTimePhone2={setTimePhone2}
        />
      }
    </>
  );
};
