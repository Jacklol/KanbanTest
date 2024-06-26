import bgBlue from '@assets/images/bg-blue.jpg';
import { values } from 'lodash';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Checkbox } from '../../../components/checkbox';
import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { DraggableModal } from '../../shared/modal';
import { px } from '../../utils';
import { IconsType } from '../constants/types';
import { useBooking } from '../hooks';
import { Calendar } from '../shared/calendar';
import { Header } from '../shared/header';

export const SectorSelection = () => {
  const {
    setData: setBooking,
    data: { locations, object, filterData, selectedSections },
  } = useBooking();

  const [isObjectSearch, setIsObjectSearch] = useState(false);
  const [sortShow, setSortShow] = useState(false);
  const [sortSelected, setSortSelected] = useState('default');
  const navigate = useNavigate();

 
};
export default SectorSelection;
