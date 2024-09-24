import { COLORS } from '@colors';
import { px } from '@utils';
import React from 'react';

export const CalendarSearchHint = ({ title, description, show = false }) => {
  if (show) {
    return (
      <div
        className="opacity-50"
        style={{
          color: COLORS.white,
          paddingTop: px(29),
        }}
      >
        <h3
          className="font-light"
          style={{
            fontSize: px(32),
            marginTop: px(5),
            marginBottom: px(11),
            lineHeight: px(18),
          }}
        >
          {title}
        </h3>
        <p
          className="font-normal"
          style={{
            lineHeight: px(20),
            fontSize: px(15),
          }}
        >
          {description}
        </p>
      </div>
    );
  }

  return null;
};

export default CalendarSearchHint;
