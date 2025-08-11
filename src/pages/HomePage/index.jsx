import { getProfile } from '@actions/profile';
import { addSubscription } from '@actions/subscription';
import { StateContext } from '@components/state-provider';
import { authActiveIdSelector, authActiveType, authSelector } from '@selectors/auth';
import { profileSelector } from '@selectors/profile';
import {
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import HeaderArea from './HeaderArea';
import PrimaryBlockSection from './PrimaryBlockSection';
import RedirectByRole from './RedirectByRole';
import SliderSection from './SliderSection';
const Footer = lazy(() => import('../../components/footer'));
const AdBannerSection = lazy(() => import('./AdBannerSection'));
const AdDraggable = lazy(() => import('./AdDraggable'));
const BlocksGridSection = lazy(() => import('./BlocksGridSection'));
const BottomAdSection = lazy(() => import('./BottomAdSection'));
const EventsCardSection = lazy(() => import('./EventsCardSection'));
const FloatingActions = lazy(() => import('./FloatingActions'));
const FullscreenVideoPlayer = lazy(() => import('./FullscreenVideoPlayer'));
const NewsletterSection = lazy(() => import('./NewsletterSection'));
const VideoModal = lazy(() => import('./VideoModal'));
const WrappedUpArrow = lazy(() => import('./WrappedUpArrow'));
const YouTubeFrameOverlay = lazy(() => import('./YouTubeFrameOverlay'));

const LazyOnViewport = ({ children, rootMargin = '200px' }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;
    const obs = new window.IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            obs.disconnect();
          }
        });
      },
      { root: null, rootMargin, threshold: 0.01 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [isVisible, rootMargin]);

  return <div ref={ref}>{isVisible ? children : null}</div>;
};

const HomePage = () => {
  const { hash } = useLocation();

  const { showSearch, setShowSearch } = useContext(StateContext);

  const profile = useSelector(profileSelector);
  const activeType = useSelector(authActiveType);
  const activeID = useSelector(authActiveIdSelector);
  const auth = useSelector(authSelector);
  const [showAdPopup, setShowAdPopup] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const videoRef = useRef(null);
  const frameRef = useRef();
  const [videoLink, setVideoLink] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const [showFrame, setShowFrame] = useState(false);
  const [slider, setSlider] = useState({ images: [], isDynamic: false });
  const [hero, setHero] = useState({ title: '', subtitle: '' });
  const [newsletter, setNewsletter] = useState({ title: '', subtitle: '' });
  const [block, setBlock] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const toggleLockClass = useCallback(() => setIsLocked(prev => !prev), []);

  const dispatch = useDispatch();

  useEffect(() => {
    if (window.location.hash === '#ad') {
      toggleLockClass();
      setShowAdPopup(true);
    }
    if (window.location.hash === '#video-modal') {
      setIsVideoModalOpen(true);
    }
  }, [toggleLockClass]);

  useEffect(() => {
    if (isLocked) document.documentElement.classList.add('lock');
    else document.documentElement.classList.remove('lock');
    return () => document.documentElement.classList.remove('lock');
  }, [isLocked]);

  useEffect(() => {
    if (!profile?.id) dispatch(getProfile());
  }, [profile?.id, dispatch]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (hash.includes('#privacy')) {
      window.scrollTo(0, document.body.scrollHeight);
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  }, [hash]);

  useEffect(() => {
    if (showSearch) document.documentElement.classList.add('lock');
    else document.documentElement.classList.remove('lock');
  }, [showSearch]);

  useEffect(() => {
    const fetchReq = async () => {
      try {
        setIsLoading(true);
        await fetch(`${import.meta.env.VITE_REACT_APP_API_ADMIN}/api/main-page?populate=deep`)
          .then(response => response.json())
          .then(data => {
            const mappedImages =
              data?.data?.attributes?.slider?.images?.data?.map(item => ({
                type: 'image',
                src: `${item?.attributes?.url}`,
              })) || [];
            setSlider({
              images: mappedImages,
              isDynamic: data?.data?.attributes?.slider?.isDynamic,
            });
            setHero({
              title: data?.data?.attributes?.title_subtitle?.title,
              subtitle: data?.data?.attributes?.title_subtitle?.subtitle,
            });
            setNewsletter({
              title: data?.data?.attributes?.newslettter_form?.title,
              subtitle: data?.data?.attributes?.newslettter_form?.subtitle,
            });
            setBlock(data?.data?.attributes?.blocks);
          })
          .then(() => setIsLoading(false));
      } catch (error) {
        console.error(error);
      }
    };
    fetchReq();
  }, []);

  const firstBlock = useMemo(() => block?.[0], [block]);

  return (
    <>
      <RedirectByRole auth={auth} activeType={activeType} activeID={activeID} />

      <HeaderArea
        isLoading={isLoading}
        menuToggleOpen={menuToggleOpen}
        showFilter={showFilter}
        setShowFilter={setShowFilter}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        toggleLockClass={toggleLockClass}
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        profile={profile}
      />

      {!isLoading && (
        <div className="global-container">
          <main>
            <SliderSection
              images={slider.images}
              loop={slider.isDynamic}
              title={hero.title}
              subtitle={hero.subtitle}
              setShowSearch={setShowSearch}
            />
            <PrimaryBlockSection
              block0={firstBlock}
              setShowVideo={setShowVideo}
              setVideoLink={setVideoLink}
              setShowFrame={setShowFrame}
            />
            <Suspense fallback={null}>
              <LazyOnViewport>
                <EventsCardSection />
              </LazyOnViewport>
            </Suspense>
            <Suspense fallback={null}>
              <LazyOnViewport>
                <BlocksGridSection
                  blocks={block}
                  setShowVideo={setShowVideo}
                  setVideoLink={setVideoLink}
                  setShowFrame={setShowFrame}
                />
              </LazyOnViewport>
            </Suspense>
            <Suspense fallback={null}>
              <LazyOnViewport>
                <AdBannerSection />
              </LazyOnViewport>
            </Suspense>
            <Suspense fallback={null}>
              <LazyOnViewport>
                <NewsletterSection
                  formTitle={newsletter.title}
                  formSubtitle={newsletter.subtitle}
                  onSubscribe={email => dispatch(addSubscription({ email }))}
                />
              </LazyOnViewport>
            </Suspense>
            <Suspense fallback={null}>
              <LazyOnViewport>
                <BottomAdSection />
              </LazyOnViewport>
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <Suspense fallback={null}>
            <LazyOnViewport>
              <WrappedUpArrow />
            </LazyOnViewport>
          </Suspense>
          <Suspense fallback={null}>
            <LazyOnViewport>
              <FloatingActions />
            </LazyOnViewport>
          </Suspense>

          <Suspense fallback={null}>
            {isVideoModalOpen && (
              <VideoModal
                isVideoModalOpen={isVideoModalOpen}
                onClose={() => setIsVideoModalOpen(false)}
                onPlay={() => setShowVideo(true)}
              />
            )}
          </Suspense>
          <Suspense fallback={null}>
            {showAdPopup && (
              <AdDraggable
                showAdPopup={showAdPopup}
                setShowAdPopup={setShowAdPopup}
                toggleLockClass={toggleLockClass}
              />
            )}
          </Suspense>
          <Suspense fallback={null}>
            {showVideo && (
              <FullscreenVideoPlayer
                showVideo={showVideo}
                setShowVideo={setShowVideo}
                setIsVideoModalOpen={setIsVideoModalOpen}
                videoRef={videoRef}
              />
            )}
          </Suspense>
          <Suspense fallback={null}>
            {showFrame && (
              <YouTubeFrameOverlay
                showFrame={showFrame}
                setShowFrame={setShowFrame}
                videoLink={videoLink}
                frameRef={frameRef}
              />
            )}
          </Suspense>
        </div>
      )}
    </>
  );
};

export default HomePage;
