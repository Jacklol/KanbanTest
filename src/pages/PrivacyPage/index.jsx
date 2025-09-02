import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { LoaderComponent } from '../../components';
import { px } from '../../constants/Px';
import { BackButton } from '../../new-architecture/shared';
import { parseMarkdown } from '../../new-architecture/utils';

export const PrivacyPage = () => {
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname, state } = location;

  const { title } = state || {};
  const handleClose = () => {
    const previousPath = state?.from || '/';
    navigate(previousPath);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setIsLoading(true);
    fetch(
      `${import.meta.env.VITE_REACT_APP_API_ADMIN}/api/content-pages?populate=deep&filters[title][$eq]=${title}`
    )
      .then(response => response.json())
      .then(d => {
        setData(d?.data?.[0]?.attributes?.content);
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      {isLoading && <LoaderComponent />}
      <div className="h-full w-full max-w-[768px] bg-white">
        <div className="scrollable-container h-full">
          <div className="global-container">
            <div className="scrollable-container max-h-full">
              <BackButton onClick={handleClose} marker />
            </div>
            <main>
              <div
                className="privacy-page bg-white"
                style={{ padding: `${px(20)} ${px(12)} ${px(60)} ${px(15)}` }}
                dangerouslySetInnerHTML={parseMarkdown(data)}
              ></div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
};
