import { Route, Routes } from 'react-router-dom';
import { StateProvider } from '../components';
import { routes } from '../constants/Routes';
import { AboutPage } from './AboutPage';
import { AccountControl } from './AccountControlPage';
import { AddCardPage } from './AddCardPage';
import { AddCodePage } from './AddCodePage';
import { AddEmailPage } from './AddEmailPage';
import { AddLoyalCardPage } from './AddLoyalCardPage';
import { AppealsPage } from './AppealsPage';
import { BlockTheAccountPage } from './BlockTheAccountPage';
import { BlockedPage } from './BlockedPage';
import { CardsTypesPage } from './CardsTypesPage';
import { CashPage } from './CashPage';
import { ChangePhonePage } from './ChangePhonePage';
import { ClubCardsPage } from './ClubCardsPage';
import ConfidentialInfoPage from './ConfigentialInfoPage';
import { DeleteAccountPage } from './DeleteAccountPage';
import { FaceIdPage } from './FaceIdPage';
import { FavouritesPage } from './FavouritesPage';
import { FeedbackPage } from './FeedbackPage';
import { FilterPage } from './FilterPage';
import { FinanceMainPage } from './FinanceMainPage';
import { History } from './History';
import { HolidayPage } from './HolidayPage';
import { HomePage } from './HomePage';
import { ItemFilterPage } from './ItemFilterPage';
import { LoginPage } from './LoginPage';
import { MapPage } from './MapPage';
import { MobilePage } from './MobilePage';
import { Notification } from './Notification';
import { NotificationDevices } from './Notification-devices';
import { NotificationDevicesList } from './NotificationDevicesList';
import { NotificationPushCodes } from './NotificationPushCodes';
import { NotificationSendingTime } from './NotificationSendingTime';
import { NotificationsPage } from './NotificationsPage';
import { OpenSoonPage } from './OpenSoonPage';
import { PreferencesPage } from './PreferencesPage';
import { PresentCardPage } from './PresentCardPage';
import { PrivacyPage } from './PrivacyPage';
import { ProfilePage } from './ProfilePage';
import { RegistrationObjectPage } from './RegistrationObjectPage';
import { RegistrationPage } from './RegistrationPage';
import { RulesAndConditionsPage } from './RulesAndConditionsPage';
import { SMSPage } from './SMSPage';
import { SettingsProfilePage } from './SettingsProfilePage';
import { SliderPage } from './SliderPage';
import { SortPage } from './SortPage';
import { StatisticPage } from './StatisticPage';
import { Test } from './Test';
import { TranslationOfficePage } from './TranslationOfficePage';
import { UserAccount } from './UserAccount';
import { UserProfile } from './UserProfile';
import { VerifyFaceIdPage } from './VerifyFaceIdPage';
import { AddCardPage } from './AddCardPage';
import { FinancePage } from './FinancePage';
import { MobilePage } from './MobilePage';
import { Test } from './Test';
import { AccountControl } from './AccountControlPage';
import { BlockTheAccountPage } from './BlockTheAccountPage';
import { RulesAndConditionsPage } from './RulesAndConditionsPage';
import { DeleteAccountPage } from './DeleteAccountPage';
import { TranslationOfficePage } from './TranslationOfficePage';
import { HolidayPage } from './HolidayPage';
import { RegistrationObjectPage } from './RegistrationObjectPage';
import { ClubCardsPage } from './ClubCardsPage';
import { SortPage } from './SortPage';
import { CardsTypesPage } from './CardsTypesPage';
import { PresentCardPage } from './PresentCardPage';
import { AddLoyalCardPage } from './AddLoyalCardPage';
import { FinanceMainPage } from './FinanceMainPage';
import { StatisticPage } from './StatisticPage';
import { CashPage } from './CashPage';
import { AboutPage } from './AboutPage';
import { FeedbackPage } from './FeedbackPage';
import { NotificationsPage } from './NotificationsPage';
import { AddAdministratorPage } from './AddAdministratorPage';
import { DemandPage } from './DemandPage';
import { ObjectFeedbackPage } from './ObjectFeedbackPage';
import { ObjectCreateFeedbackPage } from './ObjectCreateFeedbackPage';
import { TransferPage } from './TransferPage';
import { RootRouter } from './RootRouter';

export const Router = () => (
  <StateProvider>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route
        path={routes.profile}
        element={
          <RootRouter>
            <ProfilePage />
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
        path={routes.userProfile}
        element={
          <RootRouter>
            <UserProfile />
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

      <Route
        path={routes.sms}
        element={
          <RootRouter>
            <SMSPage />
          </RootRouter>
        }
      />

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
        path={routes.confidentialInfo}
        element={
          <RootRouter>
            <ConfidentialInfoPage />
          </RootRouter>
        }
      />
      <Route
        path={routes.settingsProfile}
        element={
          <RootRouter>
            <SettingsProfilePage />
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
      <Route
        path={routes.accountControl}
        element={
          <RootRouter>
            <AccountControl />
          </RootRouter>
        }
      />
      <Route
        path={routes.blockTheAccount}
        element={
          <RootRouter>
            <BlockTheAccountPage />
          </RootRouter>
        }
      />
      <Route
        path={routes.rulesAndConditions}
        element={
          <RootRouter>
            <RulesAndConditionsPage />
          </RootRouter>
        }
      />
      <Route
        path={routes.translationOffice}
        element={
          <RootRouter>
            <TranslationOfficePage />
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
        path={routes.test}
        element={
          <RootRouter>
            <Test />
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
        path={routes.addLoyalCard}
        element={
          <RootRouter>
            <AddLoyalCardPage />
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
        path={routes.objectFeedback}
        element={
          <RootRouter>
            <ObjectFeedbackPage />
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
    </Routes>
  </StateProvider>
);
