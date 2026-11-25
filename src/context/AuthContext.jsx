
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';

import mockUsers from '../data/mockUsers';
import { createMockJWT, decodeMockJWT } from '../utils/jwt';

const AuthContext = createContext(undefined);

const TOKEN_KEY = 'ims_auth_token';
const ACTIVE_USER_KEY = 'ims_active_user';
const REGISTERED_USERS_KEY = 'ims_registered_users';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [loginError, setLoginError] = useState(null);
  const [registerError, setRegisterError] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);

    if (storedToken) {
      const payload = decodeMockJWT(storedToken);

      if (payload) {
        setToken(storedToken);
        setUser({
          username: payload.sub,
          name: payload.name,
          role: payload.role,
        });
      } else {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(ACTIVE_USER_KEY);
      }
    }

    setIsCheckingSession(false);
  }, []);

  const getRegisteredUsers = () => {
    try {
      return JSON.parse(
        localStorage.getItem(REGISTERED_USERS_KEY) || '[]'
      );
    } catch {
      return [];
    }
  };

  const register = useCallback((name, username, email, password) => {
    setRegisterError(null);

    const registeredUsers = getRegisteredUsers();

    const allUsers = [...mockUsers, ...registeredUsers];

    const usernameExists = allUsers.some(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    const emailExists = allUsers.some(
      (u) => u.email && u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (usernameExists) {
      setRegisterError('Username already exists.');
      return false;
    }

    if (emailExists) {
      setRegisterError('Email already registered.');
      return false;
    }

    const newUser = {
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      password,
      role: 'USER',
    };

    localStorage.setItem(
      REGISTERED_USERS_KEY,
      JSON.stringify([...registeredUsers, newUser])
    );

    return true;
  }, []);

  const login = useCallback((username, password) => {
    setLoginError(null);

    const registeredUsers = getRegisteredUsers();
    const allUsers = [...mockUsers, ...registeredUsers];

    const match = allUsers.find(
      (u) =>
        u.username.toLowerCase() === username.trim().toLowerCase() &&
        u.password === password
    );

    if (!match) {
      setLoginError('Invalid username or password.');
      return false;
    }

    const activeUsername = localStorage.getItem(ACTIVE_USER_KEY);
    const existingToken = localStorage.getItem(TOKEN_KEY);
    const existingSessionIsValid = Boolean(
      existingToken && decodeMockJWT(existingToken)
    );

    if (
      activeUsername &&
      existingSessionIsValid &&
      activeUsername.toLowerCase() === match.username.toLowerCase()
    ) {
      setLoginError(
        'This user is already logged in. Please use different credentials.'
      );
      return false;
    }

    const newToken = createMockJWT(match);

    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(ACTIVE_USER_KEY, match.username);

    setToken(newToken);
    setUser({
      username: match.username,
      name: match.name,
      role: match.role,
    });

    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ACTIVE_USER_KEY);

    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = Boolean(token && user);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated,
      isCheckingSession,
      loginError,
      registerError,
      login,
      register,
      logout,
    }),
    [
      user,
      token,
      isAuthenticated,
      isCheckingSession,
      loginError,
      registerError,
      login,
      register,
      logout,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (ctx === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return ctx;
};
