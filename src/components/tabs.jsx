import { Fragment, useEffect, useRef, useState } from 'react';

import { px } from '../constants/Px';
import { numberPx } from '../new-architecture/utils';

const scrollToTab = (ref, number) => {
  requestAnimationFrame(() => {
    if (!ref?.current) return;

    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY - numberPx(number);

    // IMPORTANT:
    // `behavior: 'smooth'` can leave Safari/iOS in an in-between scroll state.
    // If a `position: fixed; overflow: auto` modal mounts immediately after,
    // its scroll area may render "cut" until the next user scroll triggers a repaint.
    // Using instant scroll + forcing a reflow prevents that.
    window.scrollTo({ top, behavior: 'auto' });

    // Force layout/paint flush so fixed/overflow containers render correctly right after.
    // (This is especially helpful on iOS Safari.)
    void document.documentElement.offsetHeight;
    window.dispatchEvent(new Event('scroll'));
  });
};

const SCROLL_HEIGHT = 71;

export const Tabs = ({ tabsArray, setActiveTab, defaultTab }) => {
  const [tab, setTab] = useState(defaultTab ?? tabsArray[0].title);
  const ref = useRef();

  useEffect(() => {
    if (defaultTab) {
      scrollToTab(ref, SCROLL_HEIGHT);
    }
  }, [defaultTab]);

  const handleTabClick = tabsItem => {
    if (tabsItem.onClick) {
      scrollToTab(ref, SCROLL_HEIGHT);
      tabsItem.onClick();
    } else {
      scrollToTab(ref, SCROLL_HEIGHT);
      setTab(tabsItem?.title);
      setActiveTab(tabsItem?.title);
    }
  };

  return (
    <div>
      <div className="container relative w-full overflow-x-hidden" style={{ marginBottom: px(20) }}>
        <div
          ref={ref}
          className="scrollbar-hidden flex w-full items-center justify-start overflow-x-auto"
          style={{ gap: px(10) }}
        >
          {tabsArray?.map(
            tabsItem =>
              tabsItem && (
                <button
                  onClick={() => handleTabClick(tabsItem)}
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
                    paddingTop: px(5),
                    paddingBottom: px(5),
                    paddingLeft: px(15),
                    paddingRight: px(15),
                    whiteSpace: 'nowrap',
                    border: '1px solid rgba(0, 0, 0, 0.30)',
                    color: `${tab === tabsItem?.title ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
                  }}
                >
                  {tabsItem?.title}
                </button>
              )
          )}
        </div>
      </div>
      <div>
        {tabsArray?.map(tabsItem => (
          <Fragment key={tabsItem?.title ?? Math.random()}>
            {(tab === tabsItem?.title || tab === tabsArray[0]?.title) && tabsItem?.body}
          </Fragment>
        ))}
      </div>
    </div>
  );
};
