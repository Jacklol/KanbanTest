import Banner from '@components/banner';
import React from 'react';

import { ownerObjectSearchBannerContainerStyles } from './styles';

const BannerContainer = ({ children }) => (
  <div style={ownerObjectSearchBannerContainerStyles.root}>
    {children}
    <div style={ownerObjectSearchBannerContainerStyles.bannerContainer}>
      <Banner />
    </div>
  </div>
);

export default BannerContainer;
