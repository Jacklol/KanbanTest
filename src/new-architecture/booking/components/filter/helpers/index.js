import React from 'react';

const isSectorSingleSelected = sectorKey => sectorKey === 'FREEZONEICON' || sectorKey === 'ICEICON';

const getPromotionElement = resultPromotion => {
  if (Number(resultPromotion)) {
    if (resultPromotion <= 9 && resultPromotion <= 99) {
      return (
        <tspan x="3" y="0">
          {resultPromotion}
        </tspan>
      );
    }

    if (resultPromotion > 99) {
      return (
        <tspan x="-1" y="0">
          {resultPromotion}
        </tspan>
      );
    }

    return (
      <tspan x="0" y="0">
        {resultPromotion}
      </tspan>
    );
  }
};

export { getPromotionElement, isSectorSingleSelected };
