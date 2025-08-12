import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import { StateProvider } from '../components';
import { routes } from '../constants/Routes';
import HomePage from './HomePage';
const AboutPage = lazy(() => import('./AboutPage'));
const AddAdministratorPage = lazy(() => import('./AddAdministratorPage'));
const AddCardPage = lazy(() => import('./AddCardPage'));
const AddCodePage = lazy(() => import('./AddCodePage'));
const AddEmailPage = lazy(() => import('./AddEmailPage'));
const AddLoyalCardPage = lazy(() => import('./AddLoyalCardPage'));
const AppealsPage = lazy(() => import('./AppealsPage'));
const BlockedPage = lazy(() => import('./BlockedPage'));
const BlockTheAccountPage = lazy(() => import('./BlockTheAccountPage'));
const CardsTypesProfilePage = lazy(() => import('./CardsTypesProfilePage'));
const CardsTypesPage = lazy(() => import('./CardTypesPage'));
const CashPage = lazy(() => import('./CashPage'));
const ChangePhonePage = lazy(() => import('./ChangePhonePage'));
const ChatWithSupport = lazy(() => import('./ChatWithSupport'));
const ClubCardsPage = lazy(() => import('./ClubCardsPage'));
const CookiesPage = lazy(() => import('./CookiesPage'));
const DeleteAccountPage = lazy(() => import('./DeleteAccountPage'));
const DemandPage = lazy(() => import('./DemandPage'));
const ExtractBookingPage = lazy(() => import('./ExtractBookingPage'));
const ExtractOfferPage = lazy(() => import('./ExtractOfferPage'));
const ExtractStatisticsPage = lazy(() => import('./ExtractStatisticsPage'));
const FaceIdPage = lazy(() => import('./FaceIdPage'));
const FavouritesPage = lazy(() => import('./FavouritesPage'));
const FeedbackPage = lazy(() => import('./FeedbackPage'));
const FilterPage = lazy(() => import('./FilterPage'));
const FinanceMainPage = lazy(() => import('./FinanceMainPage'));
const History = lazy(() => import('./History'));
const HolidayPage = lazy(() => import('./HolidayPage'));
const ItemFilterPage = lazy(() => import('./ItemFilterPage'));
const LoginPage = lazy(() => import('./LoginPage'));
const MapPage = lazy(() => import('./MapPage'));
const MobilePage = lazy(() => import('./MobilePage'));
const Notification = lazy(() => import('./Notification'));
const NotificationDevices = lazy(() => import('./Notification-devices'));
const NotificationDevicesList = lazy(() => import('./NotificationDevicesList'));
const NotificationPushCodes = lazy(() => import('./NotificationPushCodes'));
const NotificationSendingTime = lazy(() => import('./NotificationSendingTime'));
const NotificationsPage = lazy(() => import('./NotificationsPage'));
const ObjectCreateFeedbackPage = lazy(() => import('./ObjectCreateFeedbackPage'));
const ObjectNewsPage = lazy(() => import('./ObjectNewsPage'));
const OfUsePage = lazy(() => import('./OfUsePage'));
const OpenSoonPage = lazy(() => import('./OpenSoonPage'));
const PreferencesPage = lazy(() => import('./PreferencesPage'));
const PresentCardPage = lazy(() => import('./PresentCardPage'));
const PrivacyPage = lazy(() => import('./PrivacyPage'));
const RegistrationObjectPage = lazy(() => import('./RegistrationObjectPage'));
const RegistrationPage = lazy(() => import('./RegistrationPage'));
import { RootRouter } from './RootRouter';
const RssNewsPage = lazy(() => import('./RssNewsPage'));
const RssProductsPage = lazy(() => import('./RssProductsPage'));
const ScannerPage = lazy(() => import('./ScannerPage'));
const SchemaPage = lazy(() => import('./SchemaPage'));
import SelectProfile from './SelectProfilePage';
const SliderPage = lazy(() => import('./SliderPage'));
const SMSPage = lazy(() => import('./SMSPage'));
const SortPage = lazy(() => import('./SortPage'));
const StatisticPage = lazy(() => import('./StatisticPage'));
const TermsAndConditionsPage = lazy(() => import('./TermsAndConditionsPage'));
const TransferPage = lazy(() => import('./TransferPage'));
const UserAccount = lazy(() => import('./UserAccount'));
const VerifyFaceIdPage = lazy(() => import('./VerifyFaceIdPage'));

const BookingStack = lazy(() =>
  import('../new-architecture/booking/booking.stack').then(module => ({
    default: module.BookingStack,
  }))
);
const CompetitionStack = lazy(() =>
  import('../new-architecture/competition').then(module => ({ default: module.CompetitionStack }))
);
const GuideStack = lazy(() =>
  import('../new-architecture/guide/guide.stack').then(module => ({ default: module.GuideStack }))
);
const ObjectStack = lazy(() =>
  import('../new-architecture/object').then(module => ({ default: module.ObjectStack }))
);
const ProfileStack = lazy(() =>
  import('../new-architecture/profile').then(module => ({ default: module.ProfileStack }))
);

export const Router = () => (
  <Suspense fallback={null}>
    <StateProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path={routes.selectProfile}
          element={
            <RootRouter>
              <SelectProfile />
            </RootRouter>
          }
        />
        <Route path={routes.blocked} element={<BlockedPage />} />
        <Route
          path={routes.registrationObject}
          element={
            <RootRouter>
              <RegistrationObjectPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.addLoyalCard}
          element={
            <RootRouter>
              <AddLoyalCardPage />
            </RootRouter>
          }
        />
        <Route path={routes.termsAndConditions} element={<TermsAndConditionsPage />} />
        <Route
          path={routes.rssNews}
          element={
            <RootRouter>
              <RssNewsPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.ofUse}
          element={
            <RootRouter>
              <OfUsePage />
            </RootRouter>
          }
        />
        <Route
          path={routes.rssProducts}
          element={
            <RootRouter>
              <RssProductsPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.userAccount}
          element={
            <RootRouter>
              <UserAccount />
            </RootRouter>
          }
        />

        <Route path={routes.openSoon} element={<OpenSoonPage />} />

        <Route path={routes.sms} element={<SMSPage />} />

        <Route
          path={routes.verifyFaceId}
          element={
            <RootRouter>
              <VerifyFaceIdPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.deleteAccountPage}
          element={
            <RootRouter>
              <DeleteAccountPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.history}
          element={
            <RootRouter>
              <History />
            </RootRouter>
          }
        />

        <Route
          path={routes.notification}
          element={
            <RootRouter>
              <Notification />
            </RootRouter>
          }
        />
        <Route
          path={routes.changePhone}
          element={
            <RootRouter>
              <ChangePhonePage />
            </RootRouter>
          }
        />
        <Route
          path={routes.addCode}
          element={
            <RootRouter>
              <AddCodePage />
            </RootRouter>
          }
        />
        <Route
          path={routes.notificationDevices}
          element={
            <RootRouter>
              <NotificationDevices />
            </RootRouter>
          }
        />
        <Route
          path={routes.notificationDevicesList}
          element={
            <RootRouter>
              <NotificationDevicesList />
            </RootRouter>
          }
        />
        <Route
          path={routes.notificationPushCodes}
          element={
            <RootRouter>
              <NotificationPushCodes />
            </RootRouter>
          }
        />
        <Route
          path={routes.notificationSendingTime}
          element={
            <RootRouter>
              <NotificationSendingTime />
            </RootRouter>
          }
        />
        <Route
          path={routes.addEmail}
          element={
            <RootRouter>
              <AddEmailPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.appeals}
          element={
            <RootRouter>
              <AppealsPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.chatWithSupport}
          element={
            <RootRouter>
              <ChatWithSupport />
            </RootRouter>
          }
        />
        <Route
          path={routes.addCard}
          element={
            <RootRouter>
              <AddCardPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.finance}
          element={
            <RootRouter>
              <FinanceMainPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.mobile}
          element={
            <RootRouter>
              <MobilePage />
            </RootRouter>
          }
        />
        {/* <Route
        path={routes.accountControl}
        element={
          <RootRouter>
            <AccountControl />
          </RootRouter>
        }
      /> */}
        <Route
          path={routes.blockTheAccount}
          element={
            <RootRouter>
              <BlockTheAccountPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.holiday}
          element={
            <RootRouter>
              <HolidayPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.clubCards}
          element={
            <RootRouter>
              <ClubCardsPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.sort}
          element={
            <RootRouter>
              <SortPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.presentCard}
          element={
            <RootRouter>
              <PresentCardPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.cardTypes}
          element={
            <RootRouter>
              <CardsTypesPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.cardsTypesProfile}
          element={
            <RootRouter>
              <CardsTypesProfilePage />
            </RootRouter>
          }
        />
        <Route
          path={routes.favourites}
          element={
            <RootRouter>
              <FavouritesPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.scanner}
          element={
            <RootRouter>
              <ScannerPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.notifications}
          element={
            <RootRouter>
              <NotificationsPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.statistic}
          element={
            <RootRouter>
              <StatisticPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.cash}
          element={
            <RootRouter>
              <CashPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.about}
          element={
            <RootRouter>
              <AboutPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.feedback}
          element={
            <RootRouter>
              <FeedbackPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.objectCreateFeedback}
          element={
            <RootRouter>
              <ObjectCreateFeedbackPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.demand}
          element={
            <RootRouter>
              <DemandPage />
            </RootRouter>
          }
        />
        <Route
          path={routes.transfer}
          element={
            <RootRouter>
              <TransferPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.notificationExtractBooking}
          element={
            <RootRouter>
              <ExtractBookingPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.notificationExtractStatistics}
          element={
            <RootRouter>
              <ExtractStatisticsPage />
            </RootRouter>
          }
        />

        <Route
          path={routes.notificationExtractOffer}
          element={
            <RootRouter>
              <ExtractOfferPage />
            </RootRouter>
          }
        />

        <Route
          path={`${routes.objectNews}`}
          element={
            <RootRouter>
              <ObjectNewsPage />
            </RootRouter>
          }
        />

        <Route
          path={`${routes.shema}`}
          element={
            <RootRouter>
              <SchemaPage />
            </RootRouter>
          }
        />

        <Route path={routes.filter} element={<FilterPage />} />
        <Route path={routes.login} element={<LoginPage />} />
        <Route path={routes.registration} element={<RegistrationPage />} />
        <Route path={routes.faceId} element={<FaceIdPage />} />
        <Route path={routes.map} element={<MapPage />} />
        <Route path={routes.itemFilter} element={<ItemFilterPage />} />
        <Route path={routes.addAdministrator} element={<AddAdministratorPage />} />
        <Route path={routes.preferences} element={<PreferencesPage />} />
        <Route path={routes.slider} element={<SliderPage />} />
        <Route path={routes.privacy} element={<PrivacyPage />} />
        <Route path={routes.cookies} element={<CookiesPage />} />
      </Routes>
      <Suspense fallback={null}>
        <ProfileStack />
        <ObjectStack />
        <CompetitionStack />
        <GuideStack />
        <BookingStack />
      </Suspense>
    </StateProvider>
  </Suspense>
);
