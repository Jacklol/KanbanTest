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
import { TransferPage } from './TransferPage';
import { FinanceMainPage } from './FinanceMainPage';
import { StatisticPage } from './StatisticPage';
import { CashPage } from './CashPage';
import { AboutPage } from './AboutPage';
import { FeedbackPage } from './FeedbackPage';
import { NotificationsPage } from './NotificationsPage';
import { DemandPage } from './DemandPage';
import { ObjectFeedbackPage } from './ObjectFeedbackPage';
import { ObjectCreateFeedbackPage } from './ObjectCreateFeedbackPage';

export const Router = () => (
  <StateProvider>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path={routes.profile} element={<ProfilePage />} />
      <Route path={routes.login} element={<LoginPage />} />
      <Route path={routes.blocked} element={<BlockedPage />} />
      <Route path={routes.registration} element={<RegistrationPage />} />
      <Route path={routes.registrationObject} element={<RegistrationObjectPage />} />
      <Route path={routes.faceId} element={<FaceIdPage />} />
      <Route path={routes.map} element={<MapPage />} />
      <Route path={routes.userProfile} element={<UserProfile />} />
      <Route path={routes.slider} element={<SliderPage />} />
      <Route path={routes.userProfile} element={<UserProfile />} />
      <Route path={routes.privacy} element={<PrivacyPage />} />
      <Route path={routes.userAccount} element={<UserAccount />} />
      <Route path={routes.preferences} element={<PreferencesPage />} />
      <Route path={routes.itemFilter} element={<ItemFilterPage />} />
      <Route path={routes.openSoon} element={<OpenSoonPage />} />
      <Route path={routes.filter} element={<FilterPage />} />
      <Route path={routes.sms} element={<SMSPage />} />
      <Route path={routes.verifyFaceId} element={<VerifyFaceIdPage />} />
      <Route path={routes.deleteAccountPage} element={<DeleteAccountPage />} />
      <Route path={routes.history} element={<History />} />
      <Route path={routes.notification} element={<Notification />} />
      <Route path={routes.confidentialInfo} element={<ConfidentialInfoPage />} />
      <Route path={routes.settingsProfile} element={<SettingsProfilePage />} />
      <Route path={routes.changePhone} element={<ChangePhonePage />} />
      <Route path={routes.addCode} element={<AddCodePage />} />
      <Route path={routes.notificationDevices} element={<NotificationDevices />} />
      <Route path={routes.notificationDevicesList} element={<NotificationDevicesList />} />
      <Route path={routes.notificationPushCodes} element={<NotificationPushCodes />} />
      <Route path={routes.notificationSendingTime} element={<NotificationSendingTime />} />
      <Route path={routes.addEmail} element={<AddEmailPage />} />
      <Route path={routes.appeals} element={<AppealsPage />} />
      <Route path={routes.addCard} element={<AddCardPage />} />
      <Route path={routes.finance} element={<FinanceMainPage />} />
      <Route path={routes.mobile} element={<MobilePage />} />
      <Route path={routes.accountControl} element={<AccountControl />} />
      <Route path={routes.blockTheAccount} element={<BlockTheAccountPage />} />
      <Route path={routes.rulesAndConditions} element={<RulesAndConditionsPage />} />
      <Route path={routes.translationOffice} element={<TranslationOfficePage />} />
      <Route path={routes.holiday} element={<HolidayPage />} />
      <Route path={routes.clubCards} element={<ClubCardsPage />} />
      <Route path={routes.sort} element={<SortPage />} />
      <Route path={routes.presentCard} element={<PresentCardPage />} />
      <Route path={routes.test} element={<Test />} />
      <Route path={routes.cardTypes} element={<CardsTypesPage />} />
      <Route path={routes.addLoyalCard} element={<AddLoyalCardPage/>} />
      <Route path={routes.transfer} element={<TransferPage />} />
      <Route path={routes.addLoyalCard} element={<AddLoyalCardPage />} />
      <Route path={routes.addLoyalCard} element={<AddLoyalCardPage />} />
      <Route path={routes.favourites} element={<FavouritesPage />} />
      <Route path={routes.notifications} element={<NotificationsPage />} />
      <Route path={routes.statistic} element={<StatisticPage />} />
      <Route path={routes.cash} element={<CashPage />} />
      <Route path={routes.about} element={<AboutPage />} />
      <Route path={routes.feedback} element={<FeedbackPage />} />
      <Route path={routes.notifications} element={<NotificationsPage />} />
      <Route path={routes.objectCreateFeedback} element={<ObjectCreateFeedbackPage />} />
      <Route path={routes.objectFeedback} element={<ObjectFeedbackPage />} />
      <Route path={routes.demand} element={<DemandPage />} />
    </Routes>
  </StateProvider>
);
