import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { BackButton } from '../../new-architecture/shared';
import { parseMarkdown, px } from '../../new-architecture/utils';

export const TermsAndConditionsPage = () => {
  const [data, setData] = useState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const location = useLocation();
  const { title } = location.state || {};
  const handleClose = () => {
    const previousPath = state?.from || '/';
    navigate(previousPath);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    fetch(
      `${
        import.meta.env.VITE_REACT_APP_API_ADMIN
      }/api/content-pages?populate=deep&filters[title][$eq]=${title}`,
    )
      .then(response => response.json())
      .then(d => {
        setData(d?.data?.[0]?.attributes?.content);
      });
  }, []);

  return (
    <div className="global-container">
      <div className="scrollable-container max-h-full">
        <BackButton onClick={handleClose} marker />
      </div>
      <main>
        <div
          className="agreement terms-page bg-white"
          style={{
            padding: `${px(20)} ${px(15)} ${px(60)} ${px(15)}`,
          }}
          dangerouslySetInnerHTML={parseMarkdown(data)}
        />
      </main>
    </div>
  );
};
export default TermsAndConditionsPage;
