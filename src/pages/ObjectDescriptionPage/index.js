import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { eventObjectSelector } from '../../selectors/get-event';
import { getEvent } from '../../actions/event';
import { getContacts } from '../../actions/contacts';
import { contactsSelector } from '../../selectors/contacts';
import ObjectDescriptionComponent from '../../components/object-description-component';
import { StateContext } from '../../components/state-provider';
import DraggableModal from '../../components/draggable-modal';
import { StyledAttachment } from '../../components';
import { getAttachment } from '../../actions/attachment';

export const ObjectDescriptionPage = () => {
  const data = useSelector(eventObjectSelector);
  const contacts = useSelector(contactsSelector);
  const { showSearch, setShowSearch, show, handleClose, handleShow } = useContext(StateContext);

  const { pathname } = useLocation();
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getEvent({ id }));
  }, [id]);

  useEffect(() => {
    dispatch(getContacts({ id }));
  }, [id]);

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
      <div>
        <DraggableModal show={show} onClose={handleClose}>
          <StyledAttachment index={0} data={data} />
        </DraggableModal>
      </div>
        {data && contacts && (
          <ObjectDescriptionComponent data={data} contacts={contacts} isVisible={isVisible} />
        )}
      </main>
    </div>
  );
};
