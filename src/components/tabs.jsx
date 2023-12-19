import {  useState } from 'react';
import { px } from '../constants/Px';
import { AnimatePresence, motion, useAnimation } from 'framer-motion';

export const Tabs = ({ tabsArray }) => {
  const [tab, setTab] = useState(tabsArray[0].title);

  return (
    <div>
      <div
        className='container scroll-tabs overflow-x-auto'
        style={{ scrollbarWidth: 'none' }}
      >
        <motion.div drag='x' dragConstraints={{
                    right: 0,
                    left: -1063,
                }} className='flex items-center justify-start gap-[10px]'>
        {tabsArray?.map(tabsItem => <button
          onClick={() => setTab(tabsItem?.title)}
          key={tabsItem?.title}
          type='button'
          className={`${
            tab === tabsItem?.title ? 'bg-black text-white' : 'border-[black-300] text-black-500'
          } text-[20px] leading-[26px] font-normal px-[15px] py-[6px] rounded-[100px]`}
          style={{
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
        </button>)}
        </motion.div>
        
      </div>
      <div>
        {tabsArray?.map(tabsItem => (
          <>
            {(tab === tabsItem?.title || tab === tabsArray[0]?.title) && tabsItem?.body}
          </>
        ))}
      </div>
    </div>
  );
};
