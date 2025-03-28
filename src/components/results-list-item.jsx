import React from 'react';

export const ResultsListItem = ({ resultsListItem }) => {
  let image = null;
  console.log('resultsListItem', resultsListItem);

  switch (resultsListItem.eventType) {
    case 'guides_education': {
      image = <img src={`${import.meta.env.VITE_REACT_APP_SITE_URL}/guide.svg`} alt="Education" />;
      break;
    }
    case 'competition': {
      image = (
        <img src={`${import.meta.env.VITE_REACT_APP_SITE_URL}/tournament.svg`} alt="Tournaments" />
      );
      break;
    }
    case 'game': {
      image = <img src={`${import.meta.env.VITE_REACT_APP_SITE_URL}/games.svg`} alt="Games" />;
      break;
    }
    case 'tour': {
      image = <img src={`${import.meta.env.VITE_REACT_APP_SITE_URL}/tour-golf.svg`} alt="Games" />;
      break;
    }
    default: {
      return null;
    }
  }

  return (
    <div className="results-list-item">
      <div className="results-list-item-left">{image}</div>
      <div className="results-list-item-right">
        <h3>{resultsListItem.name}</h3>
        <p>{`${resultsListItem.country}, ${resultsListItem.region}`}</p>
      </div>
    </div>
  );
};

export default ResultsListItem;
