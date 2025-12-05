import axios from './axios'; // Assuming axios instance is exported from utils/axios.ts
import { isAxiosError } from 'axios';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_DATA_KEY = 'userData';

export const setTokens = (accessToken: string, refreshToken: string) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

export const getAccessToken = (): string | null => {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_DATA_KEY); // Clear user data on logout
};

export const login = async (email: string, password: string): Promise<void> => {
  try {
    const response = await axios.post('/v1/auth/login', {
      email,
      password,
    });

    const { access_token, refresh_token } = response.data;
    setTokens(access_token, refresh_token);
    // Optionally, fetch user profile immediately after login and store it
    await fetchUserProfile();
  } catch (error: unknown) {
    clearTokens();
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data?.message || 'Login failed');
    }
    throw new Error('An unexpected error occurred during login');
  }
};

export interface UserProfile {
  id: number;
  email: string;
  name: string;
  avatar: string;
  // Add other user fields as per API response
}

export const fetchUserProfile = async (): Promise<UserProfile> => {
  try {
    const accessToken = getAccessToken();
    if (!accessToken) {
      throw new Error('No access token found.');
    }

    const response = await axios.get('/v1/auth/profile', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const userData: UserProfile = response.data;
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
    return userData;
  } catch (error: unknown) {
    clearTokens();
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data?.message || 'Failed to fetch user profile');
    }
    throw new Error('An unexpected error occurred during profile fetching');
  }
};

export const getUserProfile = (): UserProfile | null => {
  const userData = localStorage.getItem(USER_DATA_KEY);
  return userData ? JSON.parse(userData) : null;
};
