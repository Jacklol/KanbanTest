import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { eventObjectSelector } from '../../selectors/get-event';
import { getEvent } from '../../actions/event';
import { getContacts } from '../../actions/contacts';
import { contactsSelector } from '../../selectors/contacts';
import ObjectDescriptionComponent from '../../components/object-description-component';

export const ObjectDescriptionPage = () => {
  const data = useSelector(eventObjectSelector);
  const contacts = useSelector(contactsSelector);

  const { pathname } = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getEvent({ id: 12 }));
  }, []);

  useEffect(() => {
    data && dispatch(getContacts({ id: data?.id }));
  }, [data]);

  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  function scrollHandler() {
    if (window.scrollY > scrollValue && scrollValue > 500) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setScrollValue(window.scrollY);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  window?.addEventListener('scroll', scrollHandler);
  return (
    <div className='global-container '>
      <main>
        {data && contacts && (
          <ObjectDescriptionComponent data={data} contacts={contacts} isVisible={isVisible} />
        )}
      </main>
    </div>
  );
};
