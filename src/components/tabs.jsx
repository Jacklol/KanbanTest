import { motion } from 'framer-motion';
import React, { useState } from 'react';

import { px } from '../constants/Px';

export const Tabs = ({ tabsArray }) => {
  const [tab, setTab] = useState(tabsArray[0].title);

  return (
    <div>
      <div
        className="container overflow-x-hidden"
        style={{ scrollbarWidth: 'none', marginBottom: px(20) }}
      >
        <motion.div
          drag="x"
          dragConstraints={{
            right: 0,
            left: -1061,
          }}
          className="flex items-center justify-start"
          style={{ gap: px(10) }}
        >
          {tabsArray?.map(tabsItem => (
            <button
              onClick={() => setTab(tabsItem?.title)}
              key={tabsItem?.title}
              type="button"
              className={`${
                tab === tabsItem?.title
                  ? 'bg-black text-white'
                  : 'text-black-500 border-[black-300]'
              } font-normal`}
              style={{
                borderRadius: px(100),
                fontSize: px(20),
                lineHeight: px(26),
                paddingTop: px(6),
                paddingBottom: px(6),
                paddingLeft: px(15),
                paddingRight: px(15),
                whiteSpace: 'nowrap',
                border: '1px solid rgba(0, 0, 0, 0.30)',
                color: `${tab === tabsItem?.title ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
              }}
            >
              {tabsItem?.title}
            </button>
          ))}
        </motion.div>
      </div>
      <div>
        {tabsArray?.map(tabsItem => (
          <>{(tab === tabsItem?.title || tab === tabsArray[0]?.title) && tabsItem?.body}</>
        ))}
      </div>
    </div>
  );
};
