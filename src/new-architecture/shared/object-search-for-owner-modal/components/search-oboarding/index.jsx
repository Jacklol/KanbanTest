import React from 'react';

import { ownerObjectSearchStyles } from './styles';

const OwnerObjectSearchOnboarding = () => (
  <div style={ownerObjectSearchStyles.root}>
    <h3 style={ownerObjectSearchStyles.title}>Поиск</h3>
    <p style={ownerObjectSearchStyles.subtitle}>
      Введите номер ID кабинета, номер брони или номер сертификата, а так же попробуйте поиск по
      тексту
    </p>
  </div>
);

export default OwnerObjectSearchOnboarding;
