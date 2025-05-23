/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable no-unsafe-optional-chaining */

import { defaultMark } from './defaultMark';

const COLORS = {
  sportFill: '#7f42c5',
  sportStroke: '#7f42c5',
  caughtStroke: '#7f42c5',
  caughtFill: '#369cb9',
  loveFill: '#369cb9',
  loveStroke: '#369cb9',
};

/* eslint-disable no-restricted-syntax */
const createElementFromHTML = htmlString => {
  const container = document.createElement('div');
  container.innerHTML = htmlString.trim();
  return container.firstChild;
};

const getMaxPromoValue = promotionArr => {
  let maxPromo = 0;

  const findMax = (value, checked) => {
    if ((checked || checked === undefined) && value && value !== '0 %') {
      const numericValue = +value.slice(0, -1);
      if (numericValue > maxPromo) maxPromo = numericValue;
    }
  };

  for (const pr of promotionArr) {
    findMax(pr?.caughtValue, pr?.isCaught);
    findMax(pr?.withNormValue, pr?.isCaught);
    findMax(pr?.withoutNormValue, pr?.isCaught);
    findMax(pr?.helpValue, pr?.isCaught);
    findMax(pr?.cost);
    for (const cr of pr?.customRates || []) {
      findMax(cr?.value, cr?.checked);
    }
  }

  return maxPromo;
};

export const generateIcon = (favouritesCards, id, Location) => {
  const svg = createElementFromHTML(defaultMark);

  const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  styleEl.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');
    text, tspan { font-family: 'Roboto', sans-serif !important; }
  `;
  svg.insertBefore(styleEl, svg.firstChild);

  if (!favouritesCards?.some(item => item?.eventId === id)) {
    svg.querySelector('#fav')?.setAttribute('display', 'none');
  }

  // Gather all sections, prices, and promotions as flat arrays for readability
  const allPrices = Location?.flatMap(loc => loc?.prices || []);

  const allSections = allPrices?.flatMap(price => price.sections || []);

  const allPromotions = Location?.flatMap(loc => loc?.promotions || []);

  const isSport = allSections.some(item => item?.fishingType === 'sport');

  if (isSport && allSections.length > 0) {
    svg.querySelector('#ellips')?.setAttribute('fill', COLORS.sportFill);
    svg.querySelector('#ellips')?.setAttribute('stroke', COLORS.sportStroke);
  } else {
    const allRates = allPrices.flatMap(price => price?.rates || []);
    const hasCaught = allRates.some(item => item?.isCaught);
    if (hasCaught) {
      svg.querySelector('#ellips')?.setAttribute('stroke', COLORS.caughtStroke);
      svg.querySelector('#ellips')?.setAttribute('stroke-width', '5');
      svg.querySelector('#circ')?.setAttribute('r', '22.5');
    }
  }

  // Gather all promotion rates
  const promotionRates = allPromotions.flatMap(promo => promo?.rates || []);
  const promo = getMaxPromoValue(promotionRates);

  if (promo === 0) {
    svg.querySelector('#redplashka').style.display = 'none';
  } else {
    svg.querySelector('#pn').innerHTML = promo;
    const fontSize = promo > 99 ? '8' : '10';
    svg.querySelector('#percent')?.setAttribute('font-size', fontSize);
    svg.querySelector('#_')?.setAttribute('font-size', fontSize);

    svg.querySelector('#pn')?.setAttribute('x', promo > 9 ? (promo <= 99 ? '0' : '-1') : '3');
    svg.querySelector('#pp')?.setAttribute('x', promo > 9 ? (promo <= 99 ? '0' : '1') : '-3');
  }

  ['#pn', '#percent', '#_', '#pp'].forEach(id => {
    svg.querySelector(id)?.setAttribute('font-family', 'Roboto');
  });

  const svgString = new XMLSerializer().serializeToString(svg);
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svgString)))}`;
};
