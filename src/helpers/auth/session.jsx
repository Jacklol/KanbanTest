/**
 * Сохраняет сессию в localStorage
 */
import { STORAGE_SESSION_KEY } from '@/constants/Session';

export const setSessionToStorage = (session) => localStorage.setItem(
    STORAGE_SESSION_KEY,
    JSON.stringify(session),
);
/**
 * Удаляет сессию из localStorage
 */
export const removeSessionFromStorage = () => localStorage.removeItem(STORAGE_SESSION_KEY);

const getSessionFromString = (value) => {
    if (!value) {
        return null;
    }
    try {
        return JSON.parse(value);
    } catch (error) {
        return null;
    }
};

/**
 * Достает сессию из localStorage
 */
export const getSessionFromStorage = () => {
    if (typeof window !== 'undefined') {
        const sessionString = localStorage.getItem(STORAGE_SESSION_KEY);

        return getSessionFromString(sessionString);
    }
};

/**
 * Реагирует на изменение сессии в localStorage
 * @param callback
 */
export const handleSessionInStorageChanged = (callback) => {
    window.addEventListener('storage', event => {
      if (event.key !== STORAGE_SESSION_KEY) {
        return;
      }
  
      const newSession = getSessionFromString(event.newValue);
  
      callback(newSession); });
  };

/**
 * Добавляем любой item в localStorage
 */
export const setItemToStorage = (key, item) => localStorage.setItem(
    key,
    JSON.stringify(item),
);

/**
 * Достает любой item из localStorage
 */
export const getItemFromStorage = (key) => {
    if (typeof window !== 'undefined') {
        const sessionString = localStorage.getItem(key);

        return getSessionFromString(sessionString);
    }
};

/**
 * Перезаписать токен авторизации
 */
export const setSessionToStorageWithNewRefreshToken = (session) => {
    const { user } = getSessionFromStorage() || {};
    const newSession = {
        accessToken: session.accessToken,
        refreshToken: session.refreshToken,
        user,
    };

    return (localStorage.setItem(
        STORAGE_SESSION_KEY,
        JSON.stringify(newSession),
    ));
};
